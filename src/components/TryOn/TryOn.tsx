import { useCallback, useEffect, useRef, useState } from 'react';
import type { PoseLandmarker } from '@mediapipe/tasks-vision';
import { useUi } from '@/features/ui/ui';
import { waLink } from '@/lib/whatsapp';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { LengthRuler } from '../LengthRuler/LengthRuler';
import { Sheet, SheetBody } from '../Sheet/Sheet';
import { SizeChips } from '../SizeChips/SizeChips';
import { TextAnchor } from '../TextLink/TextLink';
import { CameraError, type CameraErrorCode, getVideoInputs, openCamera, stopCamera } from '@/features/tryon/camera';
import { detectPose, createPoseLandmarker } from '@/features/tryon/pose';
import { drawPose, type GarmentCategory } from '@/features/tryon/drawing';
import { LandmarkSmoother } from '@/features/tryon/smoothing';
import type { NormalizedLandmark } from '@mediapipe/tasks-vision';
import styles from './TryOn.module.css';

type TryOnStatus = 'idle' | 'requesting-camera' | 'loading-model' | 'ready' | 'error';
type TryOnErrorCode = CameraErrorCode | 'model-failed';

interface TryOnProps {
  productName: string;
  category: GarmentCategory;
  colour: string;
  semiSheer: boolean;
  size: string | null;
  lengths: number[];
  length: number | null;
  needLength: boolean;
  sizes: string[];
  onSizeChange: (size: string) => void;
  onLengthChange: (length: number) => void;
  addDisabled: boolean;
  addLabel: string;
  onAdd: () => void;
}

const ERROR_COPY: Record<TryOnErrorCode, { title: string; detail: string; retry: boolean }> = {
  unsupported: {
    title: 'Open this page in Chrome or Safari',
    detail: 'In-app browsers may not expose the camera safely. Open the store in your regular browser and try again.',
    retry: false,
  },
  'not-https': {
    title: 'A secure connection is required',
    detail: 'Camera access works only on HTTPS or on localhost during development.',
    retry: false,
  },
  'permission-denied': {
    title: 'Camera permission was denied',
    detail: 'Allow camera access in your browser settings, then try again.',
    retry: true,
  },
  'no-camera': {
    title: 'No camera found',
    detail: 'Connect or enable a camera, then try again.',
    retry: true,
  },
  'camera-in-use': {
    title: 'Your camera is busy',
    detail: 'Close other apps using the camera, then try again.',
    retry: true,
  },
  'model-failed': {
    title: 'Live tracking could not load',
    detail: 'The local body-tracking model could not be loaded. Check your connection to this store and try again.',
    retry: true,
  },
  unknown: {
    title: 'The camera could not be opened',
    detail: 'Please try again, or ask us about fit on WhatsApp.',
    retry: true,
  },
};

const hasVisibility = (landmarks: NormalizedLandmark[], indexes: number[], threshold = 0.45): boolean =>
  indexes.every((index) => (landmarks[index]?.visibility ?? 0) >= threshold);

const averageUpperBodyVisibility = (landmarks: NormalizedLandmark[]): number => {
  const visible = [0, 11, 12, 13, 14, 15, 16, 23, 24]
    .map((index) => landmarks[index])
    .filter((point): point is NormalizedLandmark => point !== undefined && point.visibility > 0);
  return visible.length ? visible.reduce((sum, point) => sum + point.visibility, 0) / visible.length : 0;
};

const guidanceFor = (landmarks: NormalizedLandmark[] | null): string => {
  if (!landmarks) return 'Step into view';
  if (!hasVisibility(landmarks, [11, 12])) return 'Step into view';
  if (!hasVisibility(landmarks, [0], 0.35)) return 'Face the camera';
  if (averageUpperBodyVisibility(landmarks) < 0.35) return 'More light will help';
  return 'Head and shoulder tracking ready';
};

export function TryOnSheet(props: TryOnProps) {
  const { sheet } = useUi();
  if (sheet !== 'tryon') return null;
  return <TryOnSheetOpen {...props} />;
}

function TryOnSheetOpen({
  productName,
  category,
  colour,
  semiSheer,
  size,
  lengths,
  length,
  needLength,
  sizes,
  onSizeChange,
  onLengthChange,
  addDisabled,
  addLabel,
  onAdd,
}: TryOnProps) {
  const { closeSheet } = useUi();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const landmarkerRef = useRef<PoseLandmarker | null>(null);
  const smootherRef = useRef(new LandmarkSmoother());
  const frameRef = useRef<number | null>(null);
  const lastDetectionRef = useRef(0);
  const sessionRef = useRef(0);
  const activeRef = useRef(true);
  const inputsRef = useRef<MediaDeviceInfo[]>([]);
  const [status, setStatus] = useState<TryOnStatus>('idle');
  const [errorCode, setErrorCode] = useState<TryOnErrorCode | null>(null);
  const [guidance, setGuidance] = useState('Start camera to begin.');
  const [cameraCount, setCameraCount] = useState(0);
  const [frontCamera, setFrontCamera] = useState(true);

  const stopSession = useCallback((updateUi: boolean) => {
    sessionRef.current += 1;
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    landmarkerRef.current?.close();
    landmarkerRef.current = null;
    stopCamera(streamRef.current);
    streamRef.current = null;
    const video = videoRef.current;
    if (video) video.srcObject = null;
    smootherRef.current.reset();
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (canvas && context) context.clearRect(0, 0, canvas.width, canvas.height);
    if (updateUi) {
      setStatus('idle');
      setErrorCode(null);
      setGuidance('Start camera to begin.');
    }
  }, []);

  const drawFrame = useCallback((time: number) => {
    if (!activeRef.current || !landmarkerRef.current || !videoRef.current || !canvasRef.current) return;
    if (time - lastDetectionRef.current >= 1000 / 30 && videoRef.current.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      lastDetectionRef.current = time;
      try {
        const result = detectPose(landmarkerRef.current, videoRef.current, time);
        const landmarks = smootherRef.current.update(result.landmarks[0] ?? null);
        drawPose(canvasRef.current, videoRef.current, landmarks, frontCamera, { category, colour, semiSheer });
        setGuidance((previous) => {
          const next = guidanceFor(landmarks);
          return previous === next ? previous : next;
        });
      } catch {
        stopSession(false);
        setStatus('error');
        setErrorCode('model-failed');
        return;
      }
    }
    frameRef.current = requestAnimationFrame(drawFrame);
  }, [category, colour, frontCamera, semiSheer, stopSession]);

  const startSession = useCallback(
    async (facingMode: 'user' | 'environment', deviceId?: string) => {
      activeRef.current = true;
      const session = ++sessionRef.current;
      setStatus('requesting-camera');
      setErrorCode(null);
      setGuidance('Opening camera…');
      let stream: MediaStream | null = null;
      try {
        stream = await openCamera(facingMode, deviceId);
        if (!activeRef.current || session !== sessionRef.current) {
          stopCamera(stream);
          return;
        }
        streamRef.current = stream;
        const video = videoRef.current;
        if (!video) throw new Error('Camera video is unavailable.');
        video.srcObject = stream;
        await video.play();
        const inputs = await getVideoInputs().catch(() => []);
        if (!activeRef.current || session !== sessionRef.current) return;
        inputsRef.current = inputs;
        setCameraCount(inputs.length);
        setStatus('loading-model');
        setGuidance('Loading live body tracking…');
        const landmarker = await createPoseLandmarker();
        if (!activeRef.current || session !== sessionRef.current) {
          landmarker.close();
          return;
        }
        landmarkerRef.current = landmarker;
        lastDetectionRef.current = 0;
        setStatus('ready');
        setGuidance('Step into view');
        frameRef.current = requestAnimationFrame(drawFrame);
      } catch (reason) {
        if (stream) stopCamera(stream);
        if (!activeRef.current || session !== sessionRef.current) return;
        stopSession(false);
        setStatus('error');
        setErrorCode(reason instanceof CameraError ? reason.code : 'model-failed');
      }
    },
    [drawFrame, stopSession],
  );

  useEffect(() => {
    activeRef.current = true;
    const onVisibilityChange = () => {
      if (document.hidden) {
        activeRef.current = false;
        stopSession(true);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      activeRef.current = false;
      document.removeEventListener('visibilitychange', onVisibilityChange);
      stopSession(false);
    };
  }, [stopSession]);

  const handleClose = () => {
    activeRef.current = false;
    stopSession(false);
    closeSheet();
  };

  const handleSwitchCamera = () => {
    if (status !== 'ready' || cameraCount < 2) return;
    const currentId = streamRef.current?.getVideoTracks()[0]?.getSettings().deviceId;
    const next = inputsRef.current.find((input) => input.deviceId !== currentId) ?? inputsRef.current[0];
    const nextFront = !frontCamera;
    setFrontCamera(nextFront);
    stopSession(false);
    void startSession(nextFront ? 'user' : 'environment', next?.deviceId);
  };

  const handleRetry = () => {
    setStatus('idle');
    setErrorCode(null);
    setGuidance('Start camera to begin.');
  };

  const error = errorCode ? ERROR_COPY[errorCode] : null;
  const cameraActive = status === 'requesting-camera' || status === 'loading-model' || status === 'ready';

  return (
    <Sheet id="tryon" domId="tryon-sheet" variant="tryon" labelledBy="tryon-title" initialFocus="#tryon-start">
      <header>
        <h2 id="tryon-title">Try it on live</h2>
        <button type="button" className={styles.close} aria-label="Close live preview" onClick={handleClose}>
          <Icon name="close" />
        </button>
      </header>
      <SheetBody className={styles.body}>
        <div className={styles.layout}>
          <div className={styles.stage} aria-label="Live camera preview">
            <video
              ref={videoRef}
              className={[styles.video, cameraActive ? styles.visible : '', frontCamera ? styles.mirrored : ''].filter(Boolean).join(' ')}
              autoPlay
              muted
              playsInline
              aria-hidden="true"
            />
            <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
            {!cameraActive && !error ? (
              <div className={styles.stageEmpty}>
                <div>
                  <div className={styles.stageTitle}>Body tracking preview</div>
                  <p>Your head and shoulders are enough. You do not need a full-body view.</p>
                </div>
              </div>
            ) : null}
            {cameraActive ? <p className={styles.stageStatus}>{guidance}</p> : null}
          </div>

          <section className={styles.side} aria-label="Live preview controls">
            {status === 'idle' ? (
              <>
                <p className={styles.kicker}>Private by design</p>
                <h3>See the shape in motion.</h3>
                <div className={styles.privacy}>
                  <p>Your camera video stays on this device. Nothing is recorded or uploaded.</p>
                </div>
                <Button id="tryon-start" block onClick={() => void startSession('user')}>
                  <Icon name="camera" size={19} />
                  <span>Start camera</span>
                </Button>
              </>
            ) : null}

            {status === 'requesting-camera' || status === 'loading-model' ? (
              <>
                <p className={styles.kicker}>{status === 'requesting-camera' ? 'Camera' : 'Local model'}</p>
                <h3>{status === 'requesting-camera' ? 'Opening your camera…' : 'Loading body tracking…'}</h3>
                <p className={styles.live} role="status" aria-live="polite">
                  {guidance}
                </p>
              </>
            ) : null}

            {status === 'ready' ? (
              <>
                <p className={styles.kicker}>Style preview</p>
                <h3>{productName}</h3>
                <p className={styles.live} role="status" aria-live="polite">
                  {guidance}
                </p>
                <div className={styles.cameraActions}>
                  {cameraCount > 1 ? (
                    <button type="button" className={styles.smallAction} onClick={handleSwitchCamera}>
                      Switch camera
                    </button>
                  ) : null}
                </div>
                <div className={styles.controls}>
                  <label>Size</label>
                  <SizeChips sizes={sizes} selected={size} onSelect={onSizeChange} id="tryon-sizes" />
                  {needLength ? (
                    <>
                      <label>Length (inches)</label>
                      <LengthRuler lengths={lengths} selected={length} onSelect={onLengthChange} id="tryon-lengths" />
                    </>
                  ) : null}
                </div>
                <div className={styles.notice}>Style preview follows your upper body. No head-to-foot view is needed. Actual fit and drape may differ.</div>
                <Button id="tryon-add" block disabled={addDisabled} onClick={onAdd}>
                  {addLabel}
                </Button>
              </>
            ) : null}

            {error ? (
              <div className={styles.error} role="alert">
                <p className={styles.kicker}>Live preview unavailable</p>
                <h3>{error.title}</h3>
                <p>{error.detail}</p>
                <div className={styles.errorActions}>
                  {error.retry ? (
                    <Button variant="ghost" onClick={handleRetry}>
                      Try again
                    </Button>
                  ) : null}
                  <TextAnchor href={waLink(`Fit help for ${productName}`)} target="_blank" rel="noopener noreferrer">
                    Ask about fit on WhatsApp
                  </TextAnchor>
                </div>
              </div>
            ) : null}
          </section>
        </div>
      </SheetBody>
    </Sheet>
  );
}
