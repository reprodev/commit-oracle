# Repo Tarot Reader - Windows Installation Script
# Run from the repo-tarot directory

Write-Host "🔮 Installing Repo Tarot Reader..." -ForegroundColor Magenta
Write-Host ""

# Check prerequisites
Write-Host "Checking prerequisites..." -ForegroundColor Cyan

# Check Node.js
$nodeVersion = node --version 2>$null
if (-not $nodeVersion) {
    Write-Host "❌ Node.js not found. Install from https://nodejs.org" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Node.js $nodeVersion" -ForegroundColor Green

# Check if Kiro Crew is running
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5476" -Method Head -TimeoutSec 3 -ErrorAction Stop
    Write-Host "✓ Kiro Crew gateway is running" -ForegroundColor Green
} catch {
    Write-Host "❌ Kiro Crew gateway not reachable at localhost:5476" -ForegroundColor Red
    Write-Host "  Start it with: kirocrew gateway" -ForegroundColor Yellow
    exit 1
}

Write-Host ""

# Build UI
Write-Host "Building dashboard UI..." -ForegroundColor Cyan
Push-Location ui
npm install --silent
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ npm install failed" -ForegroundColor Red
    Pop-Location
    exit 1
}

npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ UI build failed" -ForegroundColor Red
    Pop-Location
    exit 1
}
Pop-Location
Write-Host "✓ UI built successfully" -ForegroundColor Green
Write-Host ""

# Get auth token
Write-Host "Getting auth token..." -ForegroundColor Cyan
$tokenOutput = kirocrew token 2>$null
if ($tokenOutput -match 'token=([^&]+)') {
    $TOKEN = $Matches[1]
    Write-Host "✓ Auth token retrieved" -ForegroundColor Green
} else {
    Write-Host "❌ Could not get auth token. Is kirocrew logged in?" -ForegroundColor Red
    exit 1
}

Write-Host ""

# Install the app
Write-Host "Installing app into Kiro Crew..." -ForegroundColor Cyan
$installBody = @{ source = (Get-Location).Path } | ConvertTo-Json
$installResult = Invoke-RestMethod -Uri "http://localhost:5476/api/apps/install?token=$TOKEN" `
    -Method POST -ContentType "application/json" -Body $installBody

if ($installResult.ok) {
    Write-Host "✓ App installed" -ForegroundColor Green
} else {
    Write-Host "⚠ Install response: $($installResult | ConvertTo-Json)" -ForegroundColor Yellow
}

# Enable the app
Write-Host "Enabling app..." -ForegroundColor Cyan
$enableResult = Invoke-RestMethod -Uri "http://localhost:5476/api/apps/repo-tarot/enable?token=$TOKEN" `
    -Method POST

if ($enableResult.ok) {
    Write-Host "✓ App enabled" -ForegroundColor Green
} else {
    Write-Host "⚠ Enable response: $($enableResult | ConvertTo-Json)" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Magenta
Write-Host "🔮 Repo Tarot Reader installed!" -ForegroundColor Magenta
Write-Host ""
Write-Host "Open the dashboard: http://localhost:5476" -ForegroundColor White
Write-Host "Look for 'Tarot' in the sidebar" -ForegroundColor White
Write-Host ""
Write-Host "Try it: ask 'Read my tarot' in any chat session" -ForegroundColor White
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Magenta
