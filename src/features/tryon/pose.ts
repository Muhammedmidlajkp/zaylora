import type { PoseLandmarker, PoseLandmarkerResult } from '@mediapipe/tasks-vision';

/** Loads MediaPipe only after the shopper has explicitly started the camera. */
export const createPoseLandmarker = async (): Promise<PoseLandmarker> => {
  const { FilesetResolver, PoseLandmarker: PoseLandmarkerClass } = await import('@mediapipe/tasks-vision');
  const vision = await FilesetResolver.forVisionTasks('/mediapipe/wasm');
  const options = {
    baseOptions: {
      modelAssetPath: '/mediapipe/models/pose_landmarker_lite.task',
      delegate: 'GPU' as const,
    },
    runningMode: 'VIDEO' as const,
    numPoses: 1,
  };

  try {
    return await PoseLandmarkerClass.createFromOptions(vision, options);
  } catch {
    return PoseLandmarkerClass.createFromOptions(vision, {
      ...options,
      baseOptions: { ...options.baseOptions, delegate: 'CPU' },
    });
  }
};

export const detectPose = (landmarker: PoseLandmarker, video: HTMLVideoElement, timestamp: number): PoseLandmarkerResult =>
  landmarker.detectForVideo(video, timestamp);
