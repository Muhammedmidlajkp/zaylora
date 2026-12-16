import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [reactRouter()],
  resolve: { tsconfigPaths: true },
  build: { sourcemap: false, cssCodeSplit: false },
  server: {
    headers: {
      // Keep MediaPipe's optional usage logging from leaving the development origin.
      'Content-Security-Policy': "connect-src 'self';",
    },
  },
});
