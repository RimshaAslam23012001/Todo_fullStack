#!/bin/bash
# Script to start both backend and frontend servers

echo "Starting TodoApp..."

# Start backend in the background
echo "Starting backend server..."
cd /mnt/e/HackathonII/TodoApp-2/backend
uvicorn src.main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

# Give backend a moment to start
sleep 2

# Start frontend in the background
echo "Starting frontend server..."
cd /mnt/e/HackathonII/TodoApp-2/frontend
npm run dev &
FRONTEND_PID=$!

# Function to handle cleanup
cleanup() {
    echo "Shutting down servers..."
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null
    exit 0
}

# Set up signal trapping to handle Ctrl+C
trap cleanup INT TERM

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID