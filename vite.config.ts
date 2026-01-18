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
      port: 3000,
      allowedHosts: true,
    },
    preview: {
      host: '0.0.0.0', // แก้จาก true เป็น '0.0.0.0' เพื่อความชัวร์
      port: 5000,
      strictPort: true,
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