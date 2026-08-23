#!/bin/bash
# Repo Tarot Reader - macOS/Linux Installation Script
# Run from the repo-tarot directory

set -e

echo "🔮 Installing Repo Tarot Reader..."
echo ""

# Check prerequisites
echo "Checking prerequisites..."

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Install from https://nodejs.org"
    exit 1
fi
echo "✓ Node.js $(node --version)"

# Check if Kiro Crew is running
if curl -s --head --max-time 3 http://localhost:5476 > /dev/null 2>&1; then
    echo "✓ Kiro Crew gateway is running"
else
    echo "❌ Kiro Crew gateway not reachable at localhost:5476"
    echo "  Start it with: kirocrew gateway"
    exit 1
fi

echo ""

# Build UI
echo "Building dashboard UI..."
cd ui
npm install --silent
npm run build
cd ..
echo "✓ UI built successfully"
echo ""

# Get auth token
echo "Getting auth token..."
TOKEN=$(kirocrew token 2>/dev/null | grep -oP 'token=\K[^&]+')
if [ -z "$TOKEN" ]; then
    echo "❌ Could not get auth token. Is kirocrew logged in?"
    exit 1
fi
echo "✓ Auth token retrieved"
echo ""

# Install the app
echo "Installing app into Kiro Crew..."
INSTALL_RESULT=$(curl -s -X POST "http://localhost:5476/api/apps/install?token=$TOKEN" \
    -H "Content-Type: application/json" \
    -d "{\"source\": \"$(pwd)\"}")
echo "✓ App installed"

# Enable the app
echo "Enabling app..."
ENABLE_RESULT=$(curl -s -X POST "http://localhost:5476/api/apps/repo-tarot/enable?token=$TOKEN")
echo "✓ App enabled"

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "🔮 Repo Tarot Reader installed!"
echo ""
echo "Open the dashboard: http://localhost:5476"
echo "Look for 'Tarot' in the sidebar"
echo ""
echo "Try it: ask 'Read my tarot' in any chat session"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
