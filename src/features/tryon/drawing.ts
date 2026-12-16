import type { NormalizedLandmark } from '@mediapipe/tasks-vision';
import { coverGeometry, mapLandmark } from './geometry';

const CONNECTIONS: readonly (readonly [number, number])[] = [
  [11, 12], [11, 13], [13, 15], [12, 14], [14, 16],
  [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [24, 26], [26, 28],
  [15, 17], [15, 19], [15, 21], [16, 18], [16, 20], [16, 22],
];

export const drawPose = (
  canvas: HTMLCanvasElement,
  video: HTMLVideoElement,
  landmarks: NormalizedLandmark[] | null,
  mirror: boolean,
): void => {
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(1, Math.floor(rect.width));
  const height = Math.max(1, Math.floor(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pixelWidth = Math.floor(width * dpr);
  const pixelHeight = Math.floor(height * dpr);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }

  const context = canvas.getContext('2d');
  if (!context) return;
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  context.clearRect(0, 0, width, height);
  if (!landmarks || video.videoWidth === 0 || video.videoHeight === 0) return;

  const geometry = coverGeometry(video.videoWidth, video.videoHeight, width, height);
  const mapped = landmarks.map((point) => mapLandmark(point, geometry, mirror));
  context.lineCap = 'round';
  context.lineJoin = 'round';
  context.strokeStyle = 'rgba(248,245,239,0.9)';
  context.fillStyle = 'rgba(212,177,92,0.95)';
  context.lineWidth = 2;

  for (const [from, to] of CONNECTIONS) {
    const start = landmarks[from];
    const end = landmarks[to];
    if (!start || !end || start.visibility < 0.25 || end.visibility < 0.25) continue;
    context.beginPath();
    context.moveTo(mapped[from]?.x ?? 0, mapped[from]?.y ?? 0);
    context.lineTo(mapped[to]?.x ?? 0, mapped[to]?.y ?? 0);
    context.stroke();
  }

  for (const index of [0, 11, 12, 23, 24, 27, 28]) {
    const point = landmarks[index];
    const position = mapped[index];
    if (!point || !position || point.visibility < 0.25) continue;
    context.beginPath();
    context.arc(position.x, position.y, index === 0 ? 4 : 3, 0, Math.PI * 2);
    context.fill();
  }
};
