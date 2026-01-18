// src/hooks/useMeeMission.ts
import { useAccount, useReadContract as useRead, useWriteContract as useWrite, useWaitForTransactionReceipt as useWaitForReceipt } from 'wagmi';
import { MeeMissionABI, CONTRACT_ADDRESSES, MissionStatus, UserMissionProgress, CardRarity } from '../contracts/addresses';

/**
 * Hook สำหรับอ่านภารกิจที่กำลัง active
 */
export function useActiveMissions() {
  const { data: missionIds, isLoading, refetch } = useRead({
    address: CONTRACT_ADDRESSES.MeeMission as `0x${string}`,
    abi: MeeMissionABI,
    functionName: 'getActiveMissions',
    query: {
      enabled: !!CONTRACT_ADDRESSES.MeeMission && CONTRACT_ADDRESSES.MeeMission !== '',
    },
  });

  return {
    missionIds: (missionIds as bigint[]) || [],
    isLoading,
    refetch,
  };
}

/**
 * Hook สำหรับอ่านข้อมูลภารกิจ
 */
export function useMissionData(missionId: bigint | undefined) {
  const { data: missionData, isLoading } = useRead({
    address: CONTRACT_ADDRESSES.MeeMission as `0x${string}`,
    abi: MeeMissionABI,
    functionName: 'missions',
    args: missionId !== undefined ? [missionId] : undefined,
    query: {
      enabled: missionId !== undefined && !!CONTRACT_ADDRESSES.MeeMission && CONTRACT_ADDRESSES.MeeMission !== '0x0000000000000000000000000000000000000000',
    },
  });

  const mission = missionData ? {
    name: (missionData as any)[0] as string,
    description: (missionData as any)[1] as string,
    minRarity: (missionData as any)[2] as CardRarity,
    rewardAmount: (missionData as any)[3] as bigint,
    rewardIpfsHash: (missionData as any)[4] as string,
    expiresAt: (missionData as any)[5] as bigint,
    isActive: (missionData as any)[6] as boolean,
  } : null;

  return {
    mission,
    isLoading,
  };
}

/**
 * Hook สำหรับตรวจสอบว่า user ทำภารกิจได้หรือไม่
 */
export function useCanCompleteMission(missionId: bigint | undefined) {
  const { address } = useAccount();
  
  const { data: canComplete, isLoading } = useRead({
    address: CONTRACT_ADDRESSES.MeeMission as `0x${string}`,
    abi: MeeMissionABI,
    functionName: 'canCompleteMission',
    args: address && missionId !== undefined ? [address, missionId] : undefined,
    query: {
      enabled: !!address && missionId !== undefined && !!CONTRACT_ADDRESSES.MeeMission && CONTRACT_ADDRESSES.MeeMission !== '0x0000000000000000000000000000000000000000',
    },
  });

  return {
    canComplete: canComplete as boolean,
    isLoading,
  };
}

/**
 * Hook สำหรับอ่านความคืบหน้าของภารกิจ
 */
export function useUserMissionProgress(missionId: bigint | undefined) {
  const { address } = useAccount();
  
  const { data: progress, isLoading } = useRead({
    address: CONTRACT_ADDRESSES.MeeMission as `0x${string}`,
    abi: MeeMissionABI,
    functionName: 'getUserMissionProgress',
    args: address && missionId !== undefined ? [address, missionId] : undefined,
    query: {
      enabled: !!address && missionId !== undefined && !!CONTRACT_ADDRESSES.MeeMission && CONTRACT_ADDRESSES.MeeMission !== '0x0000000000000000000000000000000000000000',
    },
  });

  const userProgress = progress ? {
    status: (progress as any)[0] as MissionStatus,
    canComplete: (progress as any)[1] as boolean,
    completedAt: (progress as any)[2] as bigint,
  } : null;

  return {
    progress: userProgress,
    isLoading,
  };
}

/**
 * Hook สำหรับทำภารกิจให้สำเร็จ
 */
export function useCompleteMission() {
  const { writeContract, data: hash, isPending, error } = useWrite();
  
  const { isLoading: isConfirming, isSuccess } = useWaitForReceipt({
    hash,
  });

  const completeMission = async (missionId: bigint) => {
    return writeContract({
      address: CONTRACT_ADDRESSES.MeeMission as `0x${string}`,
      abi: MeeMissionABI,
      functionName: 'completeMission',
      args: [missionId],
    });
  };

  return {
    completeMission,
    hash,
    isPending,
    isConfirming,
    isSuccess,
    error,
  };
}
