import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Split large vendors into their own chunks so no single chunk is huge
        // and charting code only loads with the pages that need it.
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // Charting is the heaviest dependency — isolate it so it only
            // loads with the pages that render charts.
            if (id.includes('recharts') || id.includes('d3-') || id.includes('victory')) {
              return 'charts';
            }
            return 'vendor';
          }
        },
      },
    },
  },
});
