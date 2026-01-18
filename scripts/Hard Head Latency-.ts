import { ethers } from "ethers";

const rpcEndpoints = [
  "https://rpc.meechain.io",
  "https://meechain.drpc.org",
  "https://rpc-testnet.meechain.io",
  "http://127.0.0.1:8545" // Local Hardhat Node
];

async function getFastestHardHeadProvider() {
  console.log("⚡ Starting Latency Race...");

  const checkPromises = rpcEndpoints.map(async (url) => {
    const start = performance.now();
    try {
      const provider = new ethers.JsonRpcProvider(url, undefined, { staticNetwork: true });

      // ยิงคำสั่งเบาๆ เพื่อวัดความเร็ว (Latency)
      await provider.getBlockNumber(); 

      const end = performance.now();
      const latency = end - start;

      console.log(`⏱️ ${url}: ${latency.toFixed(2)}ms`);
      return { url, latency, provider };
    } catch (err) {
      return { url, latency: Infinity, error: err };
    }
  });

  // รอให้ทุกตัวตอบกลับ (หรือพัง)
  const results = await Promise.all(checkPromises);

  // คัดเลือกเฉพาะตัวที่ใช้งานได้ และเรียงลำดับตามความเร็ว (น้อยไปมาก)
  const successfulNodes = results
    .filter(res => res.latency !== Infinity)
    .sort((a, b) => a.latency - b.latency);

  if (successfulNodes.length === 0) {
    throw new Error("❌ ทุก RPC ตายเรียบ! กรุณาตรวจสอบการเชื่อมต่อ");
  }

  const bestNode = successfulNodes[0];
  console.log(`🏆 Winner: ${bestNode.url} (${bestNode.latency.toFixed(2)}ms)`);

  return bestNode.provider;
}

// --- การใช้งานจริง ---
const activeProvider = await getFastestHardHeadProvider();