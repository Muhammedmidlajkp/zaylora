import type { NormalizedLandmark } from '@mediapipe/tasks-vision';
import { coverGeometry, mapLandmark } from './geometry';

export type GarmentCategory = 'sets' | 'purdah' | 'overlayers' | 'occasion' | 'hijabs';

export interface GarmentOptions {
  category: GarmentCategory;
  colour: string;
  semiSheer?: boolean;
}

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
  garment?: GarmentOptions,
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
  if (garment) drawGarment(context, mapped, width, height, garment);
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

type Point = { x: number; y: number };

const pointAt = (points: Point[], index: number): Point | null => points[index] ?? null;

const drawGarment = (
  context: CanvasRenderingContext2D,
  points: Point[],
  width: number,
  height: number,
  options: GarmentOptions,
): void => {
  const leftShoulder = pointAt(points, 11);
  const rightShoulder = pointAt(points, 12);
  if (!leftShoulder || !rightShoulder) return;

  const shoulderLeft = Math.min(leftShoulder.x, rightShoulder.x);
  const shoulderRight = Math.max(leftShoulder.x, rightShoulder.x);
  const shoulderWidth = Math.max(80, shoulderRight - shoulderLeft);
  const shoulderY = (leftShoulder.y + rightShoulder.y) / 2;
  const hipLeft = pointAt(points, 23);
  const hipRight = pointAt(points, 24);
  const waistY = hipLeft && hipRight ? Math.max(shoulderY + 80, (hipLeft.y + hipRight.y) / 2) : shoulderY + shoulderWidth * 1.45;
  const hemY = Math.min(height + 24, Math.max(waistY + shoulderWidth * 1.9, shoulderY + 250));
  const isWide = options.category === 'purdah' || options.category === 'occasion';
  const flare = shoulderWidth * (isWide ? 0.95 : 0.6);
  const leftHem = Math.max(-24, shoulderLeft - flare);
  const rightHem = Math.min(width + 24, shoulderRight + flare);
  const alpha = options.semiSheer ? 0.48 : 0.86;

  context.save();
  context.globalAlpha = alpha;
  context.fillStyle = options.colour;
  context.strokeStyle = 'rgba(248,245,239,0.76)';
  context.lineWidth = 1.5;

  context.beginPath();
  context.moveTo(shoulderLeft - shoulderWidth * 0.08, shoulderY);
  context.quadraticCurveTo(shoulderLeft, shoulderY - 10, shoulderLeft + shoulderWidth * 0.22, shoulderY - 2);
  context.lineTo(shoulderRight - shoulderWidth * 0.22, shoulderY - 2);
  context.quadraticCurveTo(shoulderRight, shoulderY - 10, shoulderRight + shoulderWidth * 0.08, shoulderY);
  context.lineTo(rightHem, hemY);
  context.lineTo(leftHem, hemY);
  context.closePath();
  context.fill();
  context.stroke();

  drawSleeve(context, points, 11, 13, 15, shoulderWidth, options.colour, alpha);
  drawSleeve(context, points, 12, 14, 16, shoulderWidth, options.colour, alpha);

  context.globalAlpha = Math.min(0.42, alpha);
  context.strokeStyle = 'rgba(248,245,239,0.62)';
  context.lineWidth = 1;
  const pleatCount = options.category === 'purdah' ? 7 : 5;
  for (let index = 1; index <= pleatCount; index += 1) {
    const x = leftHem + ((rightHem - leftHem) * index) / (pleatCount + 1);
    context.beginPath();
    context.moveTo(shoulderLeft + (shoulderRight - shoulderLeft) * (index / (pleatCount + 1)), shoulderY + 18);
    context.lineTo(x, hemY - 4);
    context.stroke();
  }
  context.restore();
};

const drawSleeve = (
  context: CanvasRenderingContext2D,
  points: Point[],
  shoulderIndex: number,
  elbowIndex: number,
  wristIndex: number,
  shoulderWidth: number,
  colour: string,
  alpha: number,
): void => {
  const shoulder = pointAt(points, shoulderIndex);
  const elbow = pointAt(points, elbowIndex);
  const wrist = pointAt(points, wristIndex);
  if (!shoulder || !elbow || !wrist) return;
  const sleeveWidth = Math.max(16, shoulderWidth * 0.16);
  const normal = (from: Point, to: Point): Point => {
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const size = Math.max(1, Math.hypot(dx, dy));
    return { x: (-dy / size) * sleeveWidth, y: (dx / size) * sleeveWidth };
  };
  const first = normal(shoulder, elbow);
  const second = normal(elbow, wrist);
  context.save();
  context.globalAlpha = alpha;
  context.fillStyle = colour;
  context.beginPath();
  context.moveTo(shoulder.x + first.x, shoulder.y + first.y);
  context.lineTo(elbow.x + first.x, elbow.y + first.y);
  context.lineTo(wrist.x + second.x * 0.62, wrist.y + second.y * 0.62);
  context.lineTo(wrist.x - second.x * 0.62, wrist.y - second.y * 0.62);
  context.lineTo(elbow.x - first.x, elbow.y - first.y);
  context.lineTo(shoulder.x - first.x, shoulder.y - first.y);
  context.closePath();
  context.fill();
  context.restore();
};
