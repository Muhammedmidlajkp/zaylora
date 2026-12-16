import type { NormalizedLandmark } from '@mediapipe/tasks-vision';

export interface CoverGeometry {
  width: number;
  height: number;
  scale: number;
  offsetX: number;
  offsetY: number;
}

/** Maps normalized video landmarks into the CSS pixels occupied by object-fit: cover. */
export const coverGeometry = (videoWidth: number, videoHeight: number, viewWidth: number, viewHeight: number): CoverGeometry => {
  const scale = Math.max(viewWidth / videoWidth, viewHeight / videoHeight);
  const width = videoWidth * scale;
  const height = videoHeight * scale;
  return { width, height, scale, offsetX: (viewWidth - width) / 2, offsetY: (viewHeight - height) / 2 };
};

export const mapLandmark = (point: NormalizedLandmark, geometry: CoverGeometry, mirror: boolean): { x: number; y: number } => {
  const x = point.x * geometry.width + geometry.offsetX;
  return { x: mirror ? geometry.width + geometry.offsetX * 2 - x : x, y: point.y * geometry.height + geometry.offsetY };
};
