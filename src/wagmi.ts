import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { defineChain } from "viem";
import { http } from "wagmi";
import { mainnet, sepolia, base, optimism, arbitrum, polygon, bsc } from "wagmi/chains";

const rpcUrl = import.meta.env.VITE_RPC_URL || "http://127.0.0.1:8545";

export const ritualchain = defineChain({
  id: 31337,
  name: "RitualChain",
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
  projectId: "eaaeb12e7ddec97201cb6e44202bea16",
  chains: [ bsc, ritualchain, mainnet, sepolia, base, optimism, arbitrum, polygon ],
  transports: {
    [bsc.id]: http(),
    [ritualchain.id]: http(undefined, {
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
