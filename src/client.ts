import { createConfig, http } from 'wagmi';
import { mainnet, bsc } from 'wagmi/chains';
import { defineChain } from 'viem';

const RPC = import.meta.env.VITE_RPC_URL || 'http://127.0.0.1:8545';

export const ritualchain = defineChain({
  id: 31337,
  name: 'RitualChain',
  nativeCurrency: { name: 'MeeChain', symbol: 'MCB', decimals: 18 },
  rpcUrls: {
    default: { http: [RPC] },
    public: { http: [RPC] },
  },
  testnet: true,
});

export const wagmiClient = createConfig({
  chains: [ritualchain, mainnet, bsc],
  transports: {
    [ritualchain.id]: http(),
    [mainnet.id]: http(),
    [bsc.id]: http(),
  },
});
