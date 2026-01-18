import { ethers } from "hardhat";

async function main() {
  console.log("🚀 Starting Deployment: MeeBot Mining...");

  // 1. รับค่าบัญชีผู้ Deploy
  const [deployer] = await ethers.getSigners();
  console.log(`👤 Deploying with account: ${deployer.address}`);

  // 2. ดึงข้อมูล Contract
  const MeeBotMining = await ethers.getContractFactory("MeeBotMining");

  // 3. สั่ง Deploy
  const miningContract = await MeeBotMining.deploy();
  await miningContract.waitForDeployment();

  const address = await miningContract.getAddress();

  console.log("✅ Deployment Success!");
  console.log(`📍 Contract Address: ${address}`);
  console.log(`Ⓜ️ Token: MeeCoin (MCB)`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});