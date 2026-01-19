const hre = require("hardhat");

/**
 * สคริปต์สำหรับ Deploy MeeChainToken
 * วิธีรัน: npx hardhat run scripts/deploy.js --network <network-name>
 */
async function main() {
  console.log("กำลังเริ่มกระบวนการ Deploy...");

  // รับข้อมูล Account ที่จะใช้ Deploy
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts ด้วยบัญชี:", deployer.address);

  // โหลด Contract Factory
  const MeeChainToken = await hre.ethers.getContractFactory("MeeChainToken");

  // สั่ง Deploy
  const token = await MeeChainToken.deploy();

  // รอให้การ Deploy สำเร็จ
  await token.waitForDeployment();

  const tokenAddress = await token.getAddress();

  console.log("-----------------------------------------------");
  console.log("MeeChainToken ถูก Deploy สำเร็จแล้ว!");
  console.log("Contract Address:", tokenAddress);
  console.log("-----------------------------------------------");
}

// จัดการ Error ที่อาจเกิดขึ้น
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });