// scripts/deploy-meechain.ts
import { ethers } from 'hardhat';
import fs from 'fs';
import path from 'path';

async function main() {
  console.log('🚀 Starting MeeChain deployment...');
  
  const [deployer] = await ethers.getSigners();
  console.log('📝 Deploying contracts with account:', deployer.address);
  
  const balance = await deployer.provider.getBalance(deployer.address);
  console.log('💰 Account balance:', ethers.formatEther(balance), 'BNB');

  // 1. Deploy MeeCard (NFT Contract)
  console.log('\n🎴 Deploying MeeCard...');
  const MeeCard = await ethers.getContractFactory('MeeBotNFT'); // Adjusted factory name to match model
  const meeCard = await MeeCard.deploy();
  await meeCard.waitForDeployment();
  const meeCardAddress = await meeCard.getAddress();
  console.log('✅ MeeCard deployed at:', meeCardAddress);

  // 2. Deploy MeeMission (Mission Contract)
  console.log('\n🎯 Deploying MeeMission...');
  const MeeMission = await ethers.getContractFactory('MeeMission');
  const meeMission = await MeeMission.deploy(meeCardAddress);
  await meeMission.waitForDeployment();
  const meeMissionAddress = await meeMission.getAddress();
  console.log('✅ MeeMission deployed at:', meeMissionAddress);

  // 3. Deploy MeeReward (Reward Contract)
  console.log('\n🎁 Deploying MeeReward...');
  const MeeReward = await ethers.getContractFactory('MeeReward');
  const meeReward = await MeeReward.deploy(meeCardAddress, meeMissionAddress);
  await meeReward.waitForDeployment();
  const meeRewardAddress = await meeReward.getAddress();
  console.log('✅ MeeReward deployed at:', meeRewardAddress);

  // 5. Save deployment info
  const deploymentInfo = {
    network: 'BSC',
    chainId: 56,
    timestamp: new Date().toISOString(),
    deployer: deployer.address,
    contracts: {
      MeeCard: meeCardAddress,
      MeeMission: meeMissionAddress,
      MeeReward: meeRewardAddress,
    }
  };

  // Save to artifacts
  const artifactsDir = path.resolve(process.cwd(), 'public', 'artifacts');
  if (!fs.existsSync(artifactsDir)) {
    fs.mkdirSync(artifactsDir, { recursive: true });
  }

  const deployPath = path.join(artifactsDir, 'meechain-deploy.json');
  fs.writeFileSync(deployPath, JSON.stringify(deploymentInfo, null, 2));
  console.log(`\n💾 Deployment info saved to: ${deployPath}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('❌ Deployment failed:', error);
    process.exit(1);
  });
