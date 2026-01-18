import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    sourcemap: false,       // 1. ปิด sourcemap เพื่อลดการจอง RAM ในการสร้างไฟล์ map
    minify: 'esbuild',      // 2. ใช้ esbuild (เร็วและกิน RAM น้อยกว่า terser)
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {     // 3. แยก Library ใหญ่ๆ ออกเป็นก้อนเล็กๆ
          vendor: ['react', 'react-dom', 'wagmi', 'viem'],
        },
      },
      cache: false,         // 4. ไม่ใช้ cache ในการ build เพื่อเคลียร์หน่วยความจำ
    },
    commonjsOptions: {
      transformMixedEsModules: true,
    },
  },
});