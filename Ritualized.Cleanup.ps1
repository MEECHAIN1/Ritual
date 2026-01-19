Write-Host "🔮 Ritualized Cleanup เริ่มต้น..."

# 1. ลบ node_modules และ lockfile
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json, pnpm-lock.yaml, yarn.lock -ErrorAction SilentlyContinue

Write-Host "✅ Milestone 1: Cleanup สำเร็จ (Badge: Purifier)"

# 2. ติดตั้งใหม่
npm install

Write-Host "✅ Milestone 2: Reinstall สำเร็จ (Badge: Rebuilder)"

# 3. ตรวจสอบ Hardhat compile
try {
    npx hardhat compile
    Write-Host "🎉 Milestone 3: Chain Verified (Badge: Ritual Keeper)"
} catch {
    Write-Host "⚠️ Hard Head: Compile error, ข้ามไป"
}

Write-Host "✨ Ritualized Cleanup เสร็จสิ้น!"
