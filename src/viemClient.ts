import { createPublicClient, http, defineChain } from 'viem';

export const ritualchain = defineChain({
  id: 31337,
  name: "RitualChain",
  nativeCurrency: { name: "MeeChain Coin", symbol: "MCB", decimals: 18 },
  rpcUrls: { 
    default: { http: ["http://127.0.0.1:8545"] } 
  },
  testnet: true,
});

const PRIMARY_RPC = import.meta.env.VITE_RPC_URL || "http://127.0.0.1:8545";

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