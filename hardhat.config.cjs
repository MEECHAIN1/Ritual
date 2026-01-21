require("@nomicfoundation/hardhat-toolbox");
const dotenv = require("dotenv");

// โหลดค่าจากไฟล์ .env หรือ Secrets
dotenv.config();

const rpcUrl = process.env.VITERPCURL || "https://ritual-chain--praphaprawanta.replit.app";
const privateKey = process.env.PRIVATE_KEY;

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
      // สำคัญมากสำหรับ Ritual และ Layer 2 อื่นๆ
      evmVersion: "paris" 
    },
  },
  networks: {
    ritual: {
      url: rpcUrl,
      accounts: (privateKey && privateKey.length >= 64) ? [privateKey.startsWith("0x") ? privateKey : `0x${privateKey}`] : [],
      chainId: 1337 
    },
    localhost: {
      url: "http://127.0.0.1:8080",
      chainId: 31337
    }
  }
};