import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: '/',
    build: {
      rollupOptions: {
        input: {
          home: path.resolve(__dirname, 'index.html'),
          openmarkdown: path.resolve(__dirname, 'openmarkdown/index.html'),
          products: path.resolve(__dirname, 'products/index.html'),
          releases: path.resolve(__dirname, 'releases/index.html'),
          blog: path.resolve(__dirname, 'blog/index.html'),
          koonj: path.resolve(__dirname, 'koonj/index.html'),
          koonjDownload: path.resolve(__dirname, 'koonj/download/index.html'),
          langbraid: path.resolve(__dirname, 'langbraid/index.html'),
          storageConnectors: path.resolve(__dirname, 'storage-connectors/index.html'),
          privacy: path.resolve(__dirname, 'privacy/index.html'),
          disclaimer: path.resolve(__dirname, 'disclaimer/index.html'),
        },
      },
    },
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});
