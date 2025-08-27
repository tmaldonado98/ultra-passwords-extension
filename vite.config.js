import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: './main.js',
      },
      output: {
        entryFileNames: '[name].js',
        format: 'es'
      },
    }
  }
});
