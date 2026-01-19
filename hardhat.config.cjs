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
      url: RITUAL_RPC_URL || "https://ritual-chain--praphaprawanta.replit.app/rpc";
      chainId: 1337, // ตรวจสอบให้ตรงกับ Chain ID ของ Ritual ที่คุณใช้
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    }
  }
}