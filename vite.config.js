import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['qa-test-app.framework.autopath.ai', 'qa-test-app.localhost', 'localhost']
  }
});


