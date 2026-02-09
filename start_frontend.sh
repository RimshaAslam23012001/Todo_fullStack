#!/bin/bash
# Build script to handle the LightningCSS issue in WSL environment

echo "Preparing to start TodoApp frontend..."

# Change to the correct directory
cd /mnt/e/HackathonII/TodoApp-2/frontend

# Remove problematic cache
rm -rf .next

# Rebuild LightningCSS for current platform
npm rebuild lightningcss

# Try to start with traditional webpack instead of Turbopack
# Since Next.js 16 defaults to Turbopack, we'll try to override it
echo "Starting development server..."

# Set environment to try to avoid the Windows binary issue
export LIGHTNINGCSS_BINARY_TARGET="linux-x64-gnu"

# Start the development server
npx next dev --port 3001