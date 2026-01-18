import ReactDOM from 'react-dom/client';
import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { RainbowKitProvider } from '@rainbow-me/rainbowkit'; // เพิ่มเข้ามา
import { config } from './wagmi';
import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from './context/AppState';
import { MeeChainProvider } from './contexts/MeeChainContext';
import App from './App'; // แก้ไขตรงนี้
import './index.css';
import '@rainbow-me/rainbowkit/styles.css'; // อย่าลืม CSS ของ RainbowKit

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 2,
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider> {/* ครอบเพื่อให้ใช้ RainbowKit ได้ทั่วแอป */}
          <MeeChainProvider>
            <AppProvider>
              <BrowserRouter>
                <App />
              </BrowserRouter>
            </AppProvider>
          </MeeChainProvider>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>
);