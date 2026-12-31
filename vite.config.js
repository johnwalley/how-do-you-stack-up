import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // Matches pages_build_output_dir in wrangler.toml.
    outDir: 'build',
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
