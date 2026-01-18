import React, { createContext, useContext, useState, useCallback } from 'react';

// 1. กำหนดโครงสร้างข้อมูล
interface AppState {
  balances: {
    token: string;
    luckiness: number;
  };
  notifications: any[];
}

const AppContext = createContext<any>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>({
    balances: { token: '0', luckiness: 10 }, // ค่าเริ่มต้น
    notifications: []
  });

  // ✅ 2. สร้างฟังก์ชัน notify (ต้องประกาศไว้ก่อนฟังก์ชันอื่นที่จะเรียกใช้มัน)
  const notify = useCallback((type: 'success' | 'error' | 'info', message: string) => {
    console.log(`[${type.toUpperCase()}]: ${message}`);
    // คุณสามารถเพิ่ม Logic แสดง UI Popup ตรงนี้ได้
  }, []);

  // 3. ฟังก์ชันอัปเดตค่า Luckiness
  const updateLuckiness = (val: number) => {
    setState(prev => ({
      ...prev,
      balances: { ...prev.balances, luckiness: prev.balances.luckiness + val }
    }));
  };

  return (
    <AppContext.Provider value={{ state, notify, updateLuckiness }}>
      {children}
    </AppContext.Provider>
  );
};

// Hook สำหรับดึงไปใช้งานในหน้าอื่นๆ
export const useApp = () => useContext(AppContext);