import { createPublicClient, http } from 'viem';
import { meechain } from './constants/chains';

// Export meechain ออกไปด้วยเพื่อให้ไฟล์อื่น (wagmi.ts) ใช้งานได้
export { meechain };

const PRIMARY_RPC = "https://127.0.0.1:8545";

export const client = createPublicClient({
  chain: RitualChain,
  transport: http(PRIMARY_RPC, {
    timeout: 10000,
    retryCount: 3,
    retryDelay: 1000,
  }),
  batch: {
    multicall: true, 
  }, 
});