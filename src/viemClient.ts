import { createPublicClient, http, defineChain } from 'viem';

export const ritualchain = defineChain({
  id: 1337,
  name: "RitualChain",
  nativeCurrency: { name: "MeeChain Coin", symbol: "MCB", decimals: 18 },
  rpcUrls: { 
    default: { http: ["https://ritual-chain--praphaprawanta.replit.app"] } 
  },
  testnet: true,
});

const PRIMARY_RPC = import.meta.env.VITE_RPC_URL || "https://ritual-chain--praphaprawanta.replit.app";

export const client = createPublicClient({
  chain: ritualchain,
  transport: http(PRIMARY_RPC, {
    timeout: 10000,
    retryCount: 3,
    retryDelay: 1000,
  }),
  batch: {
    multicall: true, 
  }, 
});