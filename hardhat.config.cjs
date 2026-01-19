require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    ritual: {
      url: VITE_RITUAL_RPC_URL || "https://ritual-chain--praphaprawanta.replit.app/rpc"
      chainId: 31337, // ตรวจสอบให้ตรงกับ Chain ID ของ Ritual ที่คุณใช้
      accounts: process.env.VITE_PRIVATE_KEY ? [process.env.VITE_PRIVATE_KEY] : [],
    }
  }
}