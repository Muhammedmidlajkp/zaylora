import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';
import { setMockDelay } from '@/api';

beforeEach(() => {
  localStorage.clear();
  setMockDelay(0);
});
afterEach(() => cleanup());
