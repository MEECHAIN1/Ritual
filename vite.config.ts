import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from "vite-tsconfig-paths";
import { nodePolyfills } from 'vite-plugin-node-polyfills';

const VITE_RITUAL_RPC_URL = process.env.VITE_RPC_URL || "https://ritual-chain--praphaprawanta.replit.app/rpc";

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
      strictPort: true,
      allowedHosts: ['.replit.dev', '.replit.app'],
      watch: {
        ignored: ['**/node_modules/**', '**/dist/**', '**/.pnpm/**'],
      },
    },
    // ย้าย optimizeDeps มาไว้ในระดับเดียวกับ server
    optimizeDeps: {
      esbuildOptions: {
        define: {
          global: 'globalThis'
        }
      },
      include: ['buffer', 'process', 'react', 'react-dom', 'wagmi', 'viem'],
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src'),
      }
    },
    build: {
      sourcemap: false,       // ปิดเพื่อลดภาระ RAM
      minify: 'esbuild',      // esbuild เร็วและกิน RAM น้อยกว่า terser
      rollupOptions: {
        cache: false,         // ไม่ใช้ cache เพื่อประหยัดพื้นที่จัดเก็บชั่วคราว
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
  }; // ปิด Return Object ให้ถูกต้อง
});