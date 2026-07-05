import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import * as path from 'path';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';
import tsconfigPaths from 'vite-tsconfig-paths';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/canva/',
  plugins: [
    tailwindcss(),
    react(),
    svgr({
      include: '**/*.svg?react',
    }),
    tsconfigPaths(),
  ],
  resolve: {
    alias: {
      '@styles': path.resolve(__dirname, 'src/styles'),
      '~': path.resolve(__dirname, './src'),
    },
  },
  build: {
    sourcemap: true,
  },
});
