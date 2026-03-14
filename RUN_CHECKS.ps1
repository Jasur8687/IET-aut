Write-Host "========================================="
Write-Host "✅ Быстрая проверка окружения"
Write-Host "========================================="

# Node and npm
Write-Host "Node:" (node -v 2>$null) 
Write-Host "npm:" (npm -v 2>$null)

# Check server port 3000
$port3000 = Get-NetTCPConnection -State Listen -LocalPort 3000 -ErrorAction SilentlyContinue
if ($port3000) { Write-Host "Port 3000 is in use." } else { Write-Host "Port 3000 is free." }

# Check files
if (Test-Path .\server\database.json) { Write-Host "server\database.json found." } else { Write-Host "server\database.json NOT found (will be created on server start)." }

Write-Host "========================================="
