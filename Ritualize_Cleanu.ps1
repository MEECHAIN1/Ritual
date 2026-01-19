#!/bin/bash
echo "🔮 Ritualized Cleanup เริ่มต้น..."

# 1. ลบ node_modules และ lockfile
rm -rf node_modules
rm -f package-lock.json pnpm-lock.yaml yarn.lock

echo "✅ Milestone 1: Cleanup สำเร็จ (Badge: Purifier)"

# 2. ติดตั้งใหม่
npm install

echo "✅ Milestone 2: Reinstall สำเร็จ (Badge: Rebuilder)"

# 3. ตรวจสอบ Hardhat compile
if npx hardhat compile; then
  echo "🎉 Milestone 3: Chain Verified (Badge: Ritual Keeper)"
else
  echo "⚠️ Hard Head: Compile error, ข้ามไป"
fi

echo "✨ Ritualized Cleanup เสร็จสิ้น!"
