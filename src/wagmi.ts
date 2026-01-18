import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { defineChain } from "viem";
import { http } from "wagmi";
import { mainnet, sepolia, base, optimism, arbitrum, polygon, bsc } from "wagmi/chains";

const rpcUrl = import.meta.env.VITE_RPC_URL || "https://ritual-chain--praphaprawanta.replit.app";

export const ritualChain = defineChain({
  id: 1337,
  name: "ritualChain",
  nativeCurrency: { name: "MeeChain Coin", symbol: "MCB", decimals: 18 },
  rpcUrls: { 
    default: { http: [rpcUrl] } 
  },
  blockExplorers: {
    default: { name: "RitualScan", url: "http://127.0.0.1:8545" }
  },
  testnet: true,
});

export const config = getDefaultConfig({
  appName: "MeeChain",
  projectId: "c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96",
  chains: [ bsc, ritualChain, mainnet, sepolia, base, optimism, arbitrum, polygon ],
  transports: {
    [bsc.id]: http(),
    [ritualChain.id]: http(undefined, {
      batch: {
        wait: 100,
      },
      retryCount: 2,
      retryDelay: 1000,
    }),
    [mainnet.id]: http(),
    [sepolia.id]: http(),
    [base.id]: http(),
    [optimism.id]: http(),
    [arbitrum.id]: http(),
    [polygon.id]: http(),
  },
  ssr: false,
});
