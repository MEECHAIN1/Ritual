import { createConfig, configureChains } from 'wagmi';
import { jsonRpcProvider } from 'wagmi/providers/jsonRpc';
import { InjectedConnector } from 'wagmi/connectors/injected';
import { WalletConnectConnector } from 'wagmi/connectors/walletConnect';
import type { Chain } from 'wagmi';

const RPC = import.meta.env.ETH_RPC_URL || 'http://127.0.0.1:8545';
const WC_PROJECT_ID = import.meta.env.WALLETCONNECT_PROJECT_ID || 'eaaeb12e7ddec97201cb6e44202bea16';

const RitualChain: Chain = {
  id: 1337,
  name: 'meechain ',
  network: 'RitualChain',
  nativeCurrency: { name: 'MeeChain', symbol: 'MCB', decimals: 18 },
  rpcUrls: {
    default: { http: [RPC] },
    public: { http: [RPC] },
  },
  testnet: true,
};

const { chains, publicClient } = configureChains(
  [RitualChain],
  [
    jsonRpcProvider({
      rpc: (chain) => {
        return { http: RPC };
      },
    }),
  ]
);

export const wagmiClient = createConfig({
  autoConnect: true,
  connectors: [
    new InjectedConnector({ chains }),
    new WalletConnectConnector({
      chains,
      options: {
        projectId:"eaaeb12e7ddec97201cb6e44202bea16",
      },
    }),
  ],
  publicClient,
});

export { chains, publicClient };
