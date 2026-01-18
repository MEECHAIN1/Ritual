// src/hooks/useMeeChain.ts
import { useAccount } from 'wagmi';
import { useUserCards, useMintCard } from './useMeeCard';
import { useActiveMissions, useCompleteMission } from './useMeeMission';
import { useState, useEffect } from 'react';

/**
 * Master hook ที่รวมทุกอย่างเข้าด้วยกัน
 */
export function useMeeChain() {
  const { address, isConnected } = useAccount();
  const { cardIds, isLoading: loadingCards, refetch: refetchCards } = useUserCards();
  const { missionIds, isLoading: loadingMissions, refetch: refetchMissions } = useActiveMissions();
  const { mintCard, isPending: isMinting } = useMintCard();
  const { completeMission, isPending: isCompleting } = useCompleteMission();

  // State สำหรับเก็บข้อมูลที่โหลดแล้ว
  const [cardsData, setCardsData] = useState<any[]>([]);
  const [missionsData, setMissionsData] = useState<any[]>([]);

  // Auto-refresh ทุก 10 วินาที
  useEffect(() => {
    if (!isConnected) return;

    const interval = setInterval(() => {
      refetchCards();
      refetchMissions();
    }, 10000);

    return () => clearInterval(interval);
  }, [isConnected, refetchCards, refetchMissions]);

  return {
    // Account info
    address,
    isConnected,
    
    // Cards
    cardIds,
    cardsData,
    loadingCards,
    refetchCards,
    mintCard,
    isMinting,
    
    // Missions
    missionIds,
    missionsData,
    loadingMissions,
    refetchMissions,
    completeMission,
    isCompleting,
  };
}

// Export all hooks
export * from './useMeeCard';
export * from './useMeeMission';
