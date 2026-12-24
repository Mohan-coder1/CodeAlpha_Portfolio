import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const resumePdfPath = path.resolve(__dirname, 'public/resume/Mohan_A_Resume.pdf');
const hasResumePdf = fs.existsSync(resumePdfPath);

// Base path configured for GitHub Pages deployment at:
// https://Mohan-coder1.github.io/CodeAlpha_Portfolio/
export default defineConfig({
  plugins: [react()],
  base: '/CodeAlpha_Portfolio/',
  define: {
    __HAS_RESUME_PDF__: JSON.stringify(hasResumePdf),
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks(rawId) {
          const id = rawId.replace(/\\/g, '/');
          if (id.includes('/node_modules/three/')) return 'three-core';
          if (id.includes('/node_modules/@react-three/')) return 'r3f-vendor';
          if (id.includes('/node_modules/framer-motion/') || id.includes('/node_modules/gsap/')) {
            return 'motion-vendor';
          }
          if (
            id.includes('/node_modules/react/') ||
            id.includes('/node_modules/react-dom/') ||
            id.includes('/node_modules/scheduler/')
          ) {
            return 'react-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
