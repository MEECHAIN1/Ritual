import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox"; // แนะนำให้ใช้ toolbox เพื่อความครบเครื่อง
import * as dotenv from "dotenv";

dotenv.config();

const config: HardhatUserConfig = {
  solidity: {
    version: "0.8.20",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    hardhat: {
      chainId: 31337 // ปรับให้ตรงกับ Frontend
    },
    ritual: {
      url: process.env.VITERPCURL || "https://ritual-chain--praphaprawanta.replit.app",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "https://api.developer.coinbase.com/rpc/v1/base/n37n6olTVl5IrGIL6TT5qywx6c3cy882",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    }
  },
  etherscan: {
    apiKey: process.env.ETHERSCANAPIKEY,
  },
};

export default config;