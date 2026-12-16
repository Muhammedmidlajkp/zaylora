import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'node_modules/@mediapipe/tasks-vision/wasm');
const target = path.join(root, 'public/mediapipe/wasm');

if (!fs.existsSync(source)) throw new Error(`MediaPipe wasm source is missing: ${source}`);
fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.cpSync(source, target, { recursive: true });
console.log('copied MediaPipe wasm to public/mediapipe/wasm');
