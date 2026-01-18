import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from "vite-tsconfig-paths";
import { nodePolyfills } from 'vite-plugin-node-polyfills';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [
      react(),
      tsconfigPaths(),
      nodePolyfills({
        globals: { Buffer: true, global: true, process: true }
      }),
    ],
    server: {
      host: true,
      port: 5000,
      watch: {
    },
    ignored: [
      '**/node_modules/**',
      '**/.local/**',
      '**/.cache/**',
      '**/dist/**'
    ],
      usePolling: true,
        interval: 1000, 
      },
      hmr: {
        clientPort: 443
      },
    optimizeDeps: {
      esbuildOption: {
        define: {
          global: 'globalThis'
        }
      },
      include: ['buffer', 'process', 'react', 'react-dom', 'wagmi', 'viem'],
    },
    define: {
      'import.meta.env.NODE_ENV': JSON.stringify(mode),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      }
    },

build: {
  rollupOptions: {
    output: {
      manualChunks: (id) => {
        if (id.includes('node_modules')) {
          if (id.includes('@reown') || id.includes('@rainbow-me') || id.includes('wagmi')) {
            return 'wallet-vendor';
          }
          return 'vendor';
        }
      }
    }
  }
 }
}
});