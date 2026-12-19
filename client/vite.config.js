import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vendor libraries are split so the entry chunk stays small and cacheable.
const VENDOR_GROUPS = [
  ['vendor-react', ['/react/', '/react-dom/', '/react-router', '/scheduler/']],
  ['vendor-motion', ['/framer-motion/', '/motion-dom/', '/motion-utils/']],
  ['vendor-forms', ['/react-hook-form/', '/zod/', '/@hookform/']],
  ['vendor-charts', ['/recharts/', '/d3-', '/victory-vendor/']],
];

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          const group = VENDOR_GROUPS.find(([, needles]) =>
            needles.some((needle) => id.includes(needle))
          );
          return group ? group[0] : undefined;
        },
      },
    },
  },
});
