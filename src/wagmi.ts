import { createConfig, http } from 'wagmi';
import { mainnet, bsc } from 'wagmi/chains';
import { defineChain } from 'viem';

// ดึง RPC จาก ENV หรือใช้ค่า Default
const RPC = import.meta.env.VITE_RPC_URL || 'https://ritual-chain--praphaprawanta.replit.app';

export const ritualChain = defineChain({
  id: 1337, // มั่นใจว่าตรงกับ Hardhat Config
  name: 'RitualChain',
  nativeCurrency: { name: 'MeeChain', symbol: 'MCB', decimals: 18 },
  rpcUrls: {
    default: { http: [RPC] },
    public: { http: [RPC] },
  },
  testnet: true,
});

export const config = createConfig({
  chains: [ritualChain, mainnet, bsc],
  transports: {
    [ritualChain.id]: http(RPC),
    [mainnet.id]: http(),
    [bsc.id]: http(),
  },
});