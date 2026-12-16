export type CameraFacingMode = 'user' | 'environment';

export type CameraErrorCode = 'unsupported' | 'not-https' | 'permission-denied' | 'no-camera' | 'camera-in-use' | 'unknown';

export class CameraError extends Error {
  readonly code: CameraErrorCode;

  constructor(code: CameraErrorCode, message: string) {
    super(message);
    this.name = 'CameraError';
    this.code = code;
  }
}

const isInAppBrowser = (): boolean =>
  /instagram|fbav|fban|snapchat|; wv\)|line\//i.test(navigator.userAgent);

export const getVideoInputs = async (): Promise<MediaDeviceInfo[]> => {
  if (!navigator.mediaDevices?.enumerateDevices) return [];
  const devices = await navigator.mediaDevices.enumerateDevices();
  return devices.filter((device) => device.kind === 'videoinput');
};

export const openCamera = async (facingMode: CameraFacingMode, deviceId?: string): Promise<MediaStream> => {
  if (isInAppBrowser()) {
    throw new CameraError('unsupported', 'Camera access is limited in in-app browsers.');
  }
  if (!window.isSecureContext && window.location.hostname !== 'localhost') {
    throw new CameraError('not-https', 'Camera access requires a secure connection.');
  }
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new CameraError('unsupported', 'This browser does not support camera access.');
  }

  const video: MediaTrackConstraints = {
    width: { ideal: 1280 },
    height: { ideal: 720 },
    ...(deviceId ? { deviceId: { exact: deviceId } } : { facingMode: { ideal: facingMode } }),
  };

  try {
    return await navigator.mediaDevices.getUserMedia({ video, audio: false });
  } catch (error) {
    const name = error instanceof DOMException ? error.name : '';
    if (name === 'NotAllowedError' || name === 'SecurityError') {
      throw new CameraError('permission-denied', 'Camera permission was denied.');
    }
    if (name === 'NotFoundError' || name === 'OverconstrainedError') {
      throw new CameraError('no-camera', 'No usable camera was found.');
    }
    if (name === 'NotReadableError' || name === 'AbortError') {
      throw new CameraError('camera-in-use', 'The camera is already in use by another app.');
    }
    throw new CameraError('unknown', 'The camera could not be opened.');
  }
};

export const stopCamera = (stream: MediaStream | null): void => {
  stream?.getTracks().forEach((track) => track.stop());
};
