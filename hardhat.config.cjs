require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

/**
 * ฟังก์ชันตรวจสอบความถูกต้องของ Private Key
 */
const getAccounts = () => {
  const pk = process.env.PRIVATE_KEY;
  if (!pk || pk.length < 64) {
    return [];
  }
  return pk.startsWith("0x") ? [pk] : [`0x${pk}`];
};

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    // อัปเดตเป็น 0.8.24 เพื่อให้ตรงกับ MeeBotNFT และ MeeBotStaking
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
      // แนะนำให้ใช้ paris หรือ london เพื่อความเสถียรบนเครือข่ายส่วนใหญ่
      evmVersion: "paris"
    },
  },
  networks: {
    hardhat: {
      chainId: 1337 
    },
    localhost: {
      url: "http://127.0.0.1:8080",
      chainId: 31337,
    },
    meechain: {
      url: process.env.RPC_URL || "https://rpc.meechain.io",
      accounts: getAccounts(),
    },
    ritual: {
      url: process.env.VITERPCURL || "https://ritual-chain--praphaprawanta.replit.app",
      accounts: getAccounts(),
    }
  },
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};