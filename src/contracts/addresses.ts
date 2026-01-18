// src/contracts/addresses.ts
import { MeeCardABI } from '../abi/MeeCard';
import { MeeMissionABI } from '../abi/MeeMission';

export { MeeCardABI, MeeMissionABI };

export const CONTRACTS = {
  MeeCard: (import.meta as any).env?.VITE_MEECARD_ADDRESS || '',
  MeeMission: (import.meta as any).env?.VITE_MEEMISSION_ADDRESS || '',
  MeeReward: (import.meta as any).env?.VITE_MEEREWARD_ADDRESS || '',
} as const;

// Rarity enum mapping
export enum CardRarity {
  COMMON = 0,
  RARE = 1,
  EPIC = 2,
  LEGENDARY = 3,
}

// Mission Status enum mapping
export enum MissionStatus {
  ACTIVE = 0,
  COMPLETED = 1,
  EXPIRED = 2,
}

// Type definitions
export type CardData = {
  rarity: CardRarity;
  mintedAt: bigint;
  ipfsHash: string;
  isLocked: boolean;
};

export type MissionData = {
  name: string;
  description: string;
  requiredCards: bigint[];
  minRarity: CardRarity;
  rewardAmount: bigint;
  rewardIpfsHash: string;
  expiresAt: bigint;
  isActive: boolean;
};

export type UserMissionProgress = {
  status: MissionStatus;
  canComplete: boolean;
  completedAt: bigint;
};
