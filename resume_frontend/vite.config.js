import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://localhost:9000',
        changeOrigin: true,
        secure: false,
        configure: (proxy, _options) => {
          proxy.on('error', (err, _req, _res) => {
            console.log('proxy error', err);
          });
          proxy.on('proxyReq', (proxyReq, req, _res) => {
            console.log('Sending Request to the Target:', req.method, req.url);
          });
          proxy.on('proxyRes', (proxyRes, req, _res) => {
            console.log('Received Response from the Target:', proxyRes.statusCode, req.url);
          });
        }
      },
    },
  },
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;

          if (id.includes('react') || id.includes('react-dom')) {
            return 'vendor_react';
          }
          if (id.includes('react-icons')) {
            return 'vendor_icons';
          }
          if (id.includes('jspdf')) {
            return 'vendor_jspdf';
          }
                    if (id.includes('html-to-image') || id.includes('html2canvas')) {
                        return 'vendor_html2image';
                    }
                    if (id.includes('react-tsparticles') || id.includes('tsparticles')) {
                        return 'vendor_particles';
                    }

                    return 'vendor';
                },
            },
        },
    },
})
