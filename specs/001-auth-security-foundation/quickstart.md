# Quickstart Guide: Authentication & Security Foundation

## Prerequisites
- Node.js 18+ for frontend
- Python 3.11+ for backend
- Neon PostgreSQL database instance
- Environment variables configured

## Setup

### 1. Environment Variables
```bash
# Backend (.env)
BETTER_AUTH_SECRET="your-secret-key-here"
DATABASE_URL="postgresql://user:password@neon-host.region.neon.tech/dbname"
JWT_SECRET_KEY="your-jwt-secret-key"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 2. Backend Installation
```bash
cd backend
pip install fastapi uvicorn python-jose[cryptography] passlib[bcrypt] better-auth psycopg2-binary sqlmodel
```

### 3. Frontend Installation
```bash
cd frontend
npm install better-auth @better-auth/react
```

## Running the Application

### Backend
```bash
cd backend
uvicorn src.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm run dev
```

## API Usage

### Register a User
```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "securepassword"}'
```

### Login
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "securepassword"}'
```

### Access Protected Resource
```bash
curl -X GET http://localhost:8000/api/protected-route \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

## Architecture Overview

1. **Frontend (Next.js)**: Uses Better Auth for user registration/login and receives JWT tokens
2. **Token Storage**: JWT tokens are stored securely in browser storage
3. **API Requests**: Frontend attaches JWT tokens to Authorization header
4. **Backend (FastAPI)**: Middleware validates JWT tokens and extracts user identity
5. **Authorization**: Endpoints verify user permissions before processing requests