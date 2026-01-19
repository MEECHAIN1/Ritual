console.log(">>>> [DEBUG] File scripts/deploy.cjs is being executed...");

const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

/**
 * 🌌 THE GRAND MEEBOT DEPLOYMENT RITUAL (DIAGNOSTIC VERSION 2.0)
 * แก้ปัญหา HH110 โดยการตรวจสอบ HTTP Response โดยตรงก่อนเริ่มงาน
 */
async function main() {
  const { ethers } = hre;

  console.log("\n" + "=".repeat(60));
  console.log("🌌  THE GRAND MEEBOT DEPLOYMENT RITUAL  🌌");
  console.log("=".repeat(60));

  const networkName = hre.network.name;
  const rpcUrl = hre.network.config.url;

  console.log(`📡 Network: ${networkName}`);
  console.log(`🔗 RPC URL: ${rpcUrl}`);

  // --- [STAGE 0: RPC CONTENT CHECK] ---
  console.log("\n🧪 STAGE 0: Diagnostic - Checking RPC Response...");

  try {
    const fetchResponse = await fetch(rpcUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: "2.0", method: "eth_blockNumber", params: [], id: 1 })
    });

    const contentType = fetchResponse.headers.get("content-type");
    const responseText = await fetchResponse.text();

    if (!contentType || !contentType.includes("application/json")) {
      console.log("\n❌ [DIAGNOSTIC RESULT]: RPC ไม่ได้ตอบกลับเป็น JSON!");
      console.log(`📌 Content-Type: ${contentType}`);
      console.log(`📄 Response (First 300 chars): \n${"-".repeat(20)}\n${responseText.substring(0, 300)}\n${"-".repeat(20)}`);

      console.log("\n💡 วิเคราะห์ปัญหา:");
      if (responseText.includes("replit") || responseText.includes("Wake up")) {
        console.log("👉 สาเหตุ: App ใน Replit หลับอยู่!");
        console.log("👉 วิธีแก้: ให้คุณเปิดลิงก์ด้านล่างนี้ใน Browser ของคุณ เพื่อปลุกให้มันตื่นก่อน:");
        console.log(`   🔗 ${rpcUrl}`);
      } else {
        console.log("👉 สาเหตุ: URL อาจผิด หรือ RPC ปลายทางมีปัญหา");
      }
      process.exit(1);
    }
    console.log("✅ [OK] RPC is speaking JSON correctly.");
  } catch (error) {
    console.log(`❌ [ERROR] ไม่สามารถส่ง HTTP Request ไปยัง RPC ได้: ${error.message}`);
    process.exit(1);
  }

  // --- [STAGE 1: ACCOUNT CHECK] ---
  console.log("\n🔍 STAGE 1: Pre-flight Verification...");
  try {
    const [deployer] = await ethers.getSigners();
    const balance = await ethers.provider.getBalance(deployer.address);
    console.log(`👤 Deployer : ${deployer.address}`);
    console.log(`💰 Balance  : ${ethers.formatEther(balance)} tokens`);

    if (balance === 0n) throw new Error("เงินไม่พอสำหรับค่าแก๊ส!");
  } catch (error) {
    console.error(`\n💀 [FATAL ERROR]: ${error.message}`);
    process.exit(1);
  }

  // --- [STAGE 2: DEPLOYMENT] ---
  console.log("\n🛠️  STAGE 2: Deploying MeeBotMining...");
  const MeeBotMining = await ethers.getContractFactory("MeeBotMining");
  const contract = await MeeBotMining.deploy();

  console.log("🚀 Transaction sent. Waiting for confirmation...");
  await contract.waitForDeployment();
  const address = await contract.getAddress();

  // --- [STAGE 3: ARTIFACTS] ---
  const artifactsDir = path.join(__dirname, "..", "public", "artifacts");
  if (!fs.existsSync(artifactsDir)) fs.mkdirSync(artifactsDir, { recursive: true });
  fs.writeFileSync(
    path.join(artifactsDir, "meebotmining-address.json"),
    JSON.stringify({ address, network: networkName, date: new Date().toISOString() }, null, 2)
  );

  console.log("\n" + "=".repeat(60));
  console.log(`✅ SUCCESS! Contract deployed at: ${address}`);
  console.log("=".repeat(60) + "\n");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});