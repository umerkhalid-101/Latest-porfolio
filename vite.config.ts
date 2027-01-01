import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          'case-studies': path.resolve(__dirname, 'case-studies.html'),
          'salams-casestudy': path.resolve(__dirname, 'salams-casestudy.html'),
          'unita-casestudy': path.resolve(__dirname, 'unita-casestudy.html'),
          'mblm-casestudy': path.resolve(__dirname, 'mblm-casestudy.html'),
          'zewards-casestudy': path.resolve(__dirname, 'zewards-casestudy.html'),
          'juno-casestudy': path.resolve(__dirname, 'juno-casestudy.html'),
          'snapflow-casestudy': path.resolve(__dirname, 'snapflow-casestudy.html'),
          'docsalot-casestudy': path.resolve(__dirname, 'docsalot-casestudy.html'),
          'adnoc-casestudy': path.resolve(__dirname, 'adnoc-casestudy.html'),
          'live-aldar-casestudy': path.resolve(__dirname, 'live-aldar-casestudy.html'),
          'duroor-casestudy': path.resolve(__dirname, 'duroor-casestudy.html'),
          'dubai-municipality-casestudy': path.resolve(__dirname, 'dubai-municipality-casestudy.html'),
          'a2rl-stem-casestudy': path.resolve(__dirname, 'a2rl-stem-casestudy.html'),
          'articles/arabic-ui-design': path.resolve(__dirname, 'articles/arabic-ui-design.html'),
        },
      },
    },
  };
});
