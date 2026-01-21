
export const MeeCardABI = [] as const;
export const MeeMissionABI = [] as const;

export enum CardRarity { Common, Rare, Epic, Legendary }
export enum MissionStatus { None, InProgress, Completed, Failed }

export interface CardData {
  rarity: CardRarity;
  mintedAt: bigint;
  ipfsHash: string;
  isLocked: boolean;
}

export interface UserMissionProgress {
  status: MissionStatus;
  canComplete: boolean;
  completedAt: bigint;
}

export const CONTRACT_ADDRESSES = {
    MeeBotNFT: (import.meta as any).env?.VITE_NFT_ADDRESS || "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0",
    MeeBotStaking: (import.meta as any).env?.VITE_STAKING_ADDRESS || "0xCf7Ed3AccA5a467e9e704C703E8D87F634fB0Fc9",
    MeeToken: (import.meta as any).env?.VITE_TOKEN_ADDRESS || "0x5FbDB2315678afecb367f032d93F642f64180aa3",
    MeeBotMarketplace: (import.meta as any).env?.VITE_MARKETPLACE_ADDRESS || "0xDc64a140Aa3E981100a9becA4E685f962f0cF6C9",
    MeeCard: (import.meta as any).env?.VITE_MEECARD_ADDRESS || "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512",
    MeeMission: (import.meta as any).env?.VITE_MEEMISSION_ADDRESS || "0x0d6a54c05cf57c0fb4c209872f2caf6fd2e89a85",
} as const;