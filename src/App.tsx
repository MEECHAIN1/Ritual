import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { Routes, Route, Navigate, HashRouter as Router, Link, useLocation } from "react-router-dom";
import { ethers } from 'ethers';
import { 
  WagmiProvider, 
  createConfig, 
  http, 
  useAccount,
  useChainId
} from "wagmi";
import { mainnet, sepolia } from "wagmi/chains";
import { 
  RainbowKitProvider, 
  ConnectButton, 
  getDefaultConfig, 
  darkTheme 
} from "@rainbow-me/rainbowkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "@rainbow-me/rainbowkit/styles.css";

// --- 1. GLOBAL STYLES & CONFIG ---

const MeeBotStyles = () => (
  <style>{`
    :root {
      --meebot-bg: #0f172a;
      --meebot-surface: #1e293b;
      --meebot-accent: #ff8906;
      --meebot-highlight: #f97316;
      --meebot-border: #334155;
      --meebot-text-primary: #f8fafc;
      --meebot-text-secondary: #94a3b8;
    }
    body {
      margin: 0;
      padding: 0;
      background-color: #0f172a !important; /* บังคับพื้นหลังเข้ม */
      color: #f8fafc;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
    }
    @keyframes loading {
      0% { width: 0%; }
      100% { width: 100%; }
    }
    .loading-bar {
      height: 100%;
      background: linear-gradient(90deg, #ff8906, #f97316);
      animation: loading 2.5s ease-in-out forwards;
    }
    .no-underline { text-decoration: none; }
  `}</style>
);

const config = getDefaultConfig({
  appName: 'MeeChain Ritual',
  projectId: '95a4327245369683787752e2554746f3',
  chains: [mainnet, sepolia],
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http(),
  },
});

const queryClient = new QueryClient();

// --- 2. MOCK PROVIDERS (เพื่อให้ระบบรันได้โดยไม่ถามหาไฟล์ย่อย) ---

const AppProvider = ({ children }) => <div>{children}</div>;
const MeeChainProvider = ({ children }) => <div>{children}</div>;
const MiningProvider = ({ children }) => <div>{children}</div>;
const AvatarProvider = ({ children }) => <div>{children}</div>;
const TranslationProvider = ({ children }) => <div>{children}</div>;
const CelebrationProvider = ({ children }) => <div>{children}</div>;

// --- 3. UI COMPONENTS ---

const Navbar = () => (
  <nav className="bg-[#1e293b] border-b border-[#334155] p-4 flex justify-between items-center sticky top-0 z-50 shadow-2xl">
    <Link to="/" className="flex items-center gap-3 no-underline">
      <div className="w-10 h-10 bg-[#ff8906] rounded-xl flex items-center justify-center font-black text-white shadow-[0_0_15px_rgba(255,137,6,0.3)]">M</div>
      <span className="font-bold text-xl tracking-tighter text-white">MeeChain</span>
    </Link>
    <div className="hidden lg:flex gap-8 text-sm font-semibold uppercase tracking-wider">
      <Link to="/mining" className="text-[#94a3b8] hover:text-[#ff8906] no-underline transition-all">Mining</Link>
      <Link to="/dashboard" className="text-[#94a3b8] hover:text-[#ff8906] no-underline transition-all">Command</Link>
      <Link to="/staking" className="text-[#94a3b8] hover:text-[#ff8906] no-underline transition-all">Staking</Link>
      <Link to="/gallery" className="text-[#94a3b8] hover:text-[#ff8906] no-underline transition-all">Vault</Link>
    </div>
    <ConnectButton accountStatus="avatar" chainStatus="icon" showBalance={false} />
  </nav>
);

const NetworkBanner = () => (
  <div className="bg-[#ff8906]/10 text-[#ff8906] text-[10px] py-1.5 text-center font-mono uppercase tracking-[0.3em] border-b border-[#ff8906]/20">
    ⚡ Ritual Network Protocol v3.0.1 Online
  </div>
);

// --- 4. PAGE MODULES ---

const MiningPage = () => {
  const { address } = useAccount();
  return (
    <div className="p-6 md:p-12 max-w-5xl mx-auto">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h2 className="text-4xl font-black text-white tracking-tighter">MINING STATION</h2>
          <p className="text-[#94a3b8] mt-1">Extract MCB tokens through the sacred ritual</p>
        </div>
        <div className="hidden md:block bg-[#1e293b] px-4 py-2 rounded-lg border border-[#334155] text-xs font-mono">
          STATUS: <span className="text-green-400">OPERATIONAL</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-[#1e293b] p-8 rounded-3xl border border-[#334155] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl">⛏️</div>
          <p className="text-[#94a3b8] uppercase text-xs font-bold tracking-[0.2em] mb-4">Total Rewards Earned</p>
          <div className="flex items-baseline gap-2">
            <span className="text-6xl font-black text-white">0.00</span>
            <span className="text-xl font-bold text-[#ff8906]">MCB</span>
          </div>
          <div className="mt-8 flex gap-4">
            <button className="flex-1 py-4 bg-[#ff8906] hover:bg-[#f97316] text-white rounded-2xl font-black text-lg shadow-xl shadow-orange-900/30 border-none cursor-pointer transition-transform active:scale-95">
              START MINING
            </button>
            <button className="px-8 py-4 bg-[#334155] hover:bg-[#475569] text-white rounded-2xl font-bold border-none cursor-pointer transition-all">
              CLAIM
            </button>
          </div>
        </div>
        
        <div className="bg-[#1e293b] p-8 rounded-3xl border border-[#334155] flex flex-col justify-between">
          <div>
            <p className="text-[#94a3b8] uppercase text-xs font-bold tracking-widest mb-1">Hashrate</p>
            <p className="text-3xl font-mono text-white">10.0 <span className="text-sm">MCB/blk</span></p>
          </div>
          <div className="mt-6 pt-6 border-t border-[#334155]">
            <p className="text-[#94a3b8] text-xs mb-4">Current session active for 0 mins</p>
            <div className="w-full h-2 bg-[#0f172a] rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-1/3 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 5. MAIN APP LOGIC ---

const AppContent = () => {
  const [showSplash, setShowSplash] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // ปิด Splash เมื่อโหลดเสร็จ
    const timer = setTimeout(() => setShowSplash(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <div className="fixed inset-0 z-[100] bg-[#0f172a] flex flex-col items-center justify-center overflow-hidden font-sans">
        <MeeBotStyles />
        <div className="relative">
          {/* แสงฟุ้งข้างหลังป้องกันจอดำสนิท */}
          <div className="absolute inset-0 bg-[#ff8906]/10 blur-[120px] rounded-full"></div>
          
          <div className="relative flex flex-col items-center">
            <div className="w-32 h-32 md:w-40 md:h-40 bg-gradient-to-br from-[#ff8906] to-[#f97316] rounded-[2rem] flex items-center justify-center text-white text-7xl font-black shadow-[0_20px_50px_rgba(255,137,6,0.4)] animate-bounce">
              M
            </div>
            
            <div className="mt-12 text-center">
              <h2 className="text-5xl font-black text-white tracking-tighter mb-4">
                MEE<span className="text-[#ff8906]">CHAIN</span>
              </h2>
              <div className="w-64 h-1.5 bg-[#1e293b] rounded-full overflow-hidden border border-[#334155]">
                <div className="loading-bar"></div>
              </div>
              <p className="mt-4 text-[#94a3b8] text-[10px] font-mono tracking-[0.4em] uppercase opacity-60">
                Initializing Ritual Protocol...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col font-sans relative">
      <MeeBotStyles />
      <NetworkBanner />
      <Navbar />
      
      <main className="w-full flex-grow relative pb-20">
        <Routes>
          <Route path="/" element={<Navigate to="/mining" replace />} />
          <Route path="/mining" element={<MiningPage />} />
          <Route path="/command" element={<div className="p-20 text-center text-[#94a3b8]">Command Dashboard Loading...</div>} />
          <Route path="/dashboard" element={<div className="p-20 text-center text-[#94a3b8]">User Statistics Hub</div>} />
          <Route path="/genesis" element={<div className="p-20 text-center text-[#94a3b8]">Genesis Ritual Chamber</div>} />
          <Route path="/staking" element={<div className="p-20 text-center text-[#94a3b8]">Staking Vault v1.0</div>} />
          <Route path="/gallery" element={<div className="p-20 text-center text-[#94a3b8]">NFT Artifacts Gallery</div>} />
          <Route path="/events" element={<div className="p-20 text-center text-[#94a3b8]">Protocol Event Logs</div>} />
          <Route path="/admin" element={<div className="p-20 text-center text-[#94a3b8]">Admin Controller Access</div>} />
        </Routes>
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#1e293b] border-t border-[#334155] grid grid-cols-4 p-3 z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <Link to="/mining" className="flex flex-col items-center gap-1 no-underline">
          <span className="text-xl">⛏️</span>
          <span className="text-[9px] font-bold text-[#ff8906]">MINING</span>
        </Link>
        <Link to="/dashboard" className="flex flex-col items-center gap-1 no-underline">
          <span className="text-xl">📊</span>
          <span className="text-[9px] font-bold text-[#94a3b8]">STATS</span>
        </Link>
        <Link to="/staking" className="flex flex-col items-center gap-1 no-underline">
          <span className="text-xl">🥩</span>
          <span className="text-[9px] font-bold text-[#94a3b8]">STAKE</span>
        </Link>
        <Link to="/gallery" className="flex flex-col items-center gap-1 no-underline">
          <span className="text-xl">🖼️</span>
          <span className="text-[9px] font-bold text-[#94a3b8]">NFTS</span>
        </Link>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider theme={darkTheme({
          accentColor: '#ff8906',
          accentColorForeground: 'white',
          borderRadius: 'large',
        })} modalSize="compact">
          <MeeChainProvider>
            <AppProvider>
              <MiningProvider>
                <AvatarProvider>
                  <TranslationProvider>
                    <CelebrationProvider>
                      <Router>
                        <AppContent />
                      </Router>
                    </CelebrationProvider>
                  </TranslationProvider>
                </AvatarProvider>
              </MiningProvider>
            </AppProvider>
          </MeeChainProvider>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}