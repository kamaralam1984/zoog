#!/bin/bash
echo "🚀 Starting Zoogel Platform..."

# Start Docker services
echo "📦 Starting PostgreSQL + Redis..."
docker compose up -d postgres redis

# Wait for DB to be ready
echo "⏳ Waiting for database..."
sleep 5

# Start backend
echo "⚙️  Starting NestJS backend (port 4000)..."
cd backend && npm run start:dev &
BACKEND_PID=$!

# Start frontend
echo "🌐 Starting Next.js frontend (port 3001)..."
cd .. && npm run dev -- --port 3001 &
FRONTEND_PID=$!

echo ""
echo "✅ Zoogel is running!"
echo "   Frontend  → http://localhost:3001"
echo "   Backend   → http://localhost:4000/api/v1"
echo "   Swagger   → http://localhost:4000/api/docs"
echo "   pgAdmin   → http://localhost:5050  (admin@zoogel.com / admin@2025)"
echo "   Redis GUI → http://localhost:8081"
echo ""
echo "Press Ctrl+C to stop all services"

wait $BACKEND_PID $FRONTEND_PID
