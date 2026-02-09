#!/bin/bash

# Script to start the Todo App backend and frontend with proper configuration for WSL

echo "Starting Todo App..."

# Start backend in background
echo "Starting backend server..."
cd /mnt/e/HackathonII/TodoApp-2/backend
python -m uvicorn src.main:app --reload --port 8000 &
BACKEND_PID=$!

# Give backend a moment to start
sleep 3

# Start frontend in background
echo "Starting frontend server..."
cd /mnt/e/HackathonII/TodoApp-2/frontend
LIGHTNINGCSS_BINARY_TARGET=linux-x64-gnu npm run dev &
FRONTEND_PID=$!

# Function to cleanup on exit
cleanup() {
    echo "Shutting down servers..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

trap cleanup SIGINT SIGTERM

echo "Backend running on http://127.0.0.1:8000"
echo "Frontend running on http://localhost:3000"
echo "Press Ctrl+C to stop"

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID