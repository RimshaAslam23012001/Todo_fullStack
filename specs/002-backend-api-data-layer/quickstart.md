# Quickstart Guide: Backend API & Data Layer

## Prerequisites
- Python 3.11+
- PostgreSQL-compatible database (Neon Serverless PostgreSQL recommended)
- Environment variables configured

## Setup

### 1. Environment Variables
```bash
# Backend (.env)
DATABASE_URL="postgresql://user:password@neon-host.region.neon.tech/dbname"
JWT_SECRET_KEY="your-jwt-secret-key-from-spec1"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=30
DEBUG=True
```

### 2. Backend Installation
```bash
cd backend
pip install fastapi uvicorn python-jose[cryptography] passlib[bcrypt] sqlmodel psycopg2-binary
```

## Running the Application

### Backend
```bash
cd backend
uvicorn src.main:app --reload --port 8000
```

## API Usage

### Get User's Tasks
```bash
curl -X GET http://localhost:8000/api/{user_id}/tasks \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

### Create a Task
```bash
curl -X POST http://localhost:8000/api/{user_id}/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -d '{"title": "Sample Task", "description": "Task description"}'
```

### Update a Task
```bash
curl -X PUT http://localhost:8000/api/{user_id}/tasks/{task_id} \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -d '{"title": "Updated Task", "description": "Updated description", "completed": true}'
```

### Delete a Task
```bash
curl -X DELETE http://localhost:8000/api/{user_id}/tasks/{task_id} \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

### Toggle Task Completion
```bash
curl -X PATCH http://localhost:8000/api/{user_id}/tasks/{task_id}/complete \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

## Architecture Overview

1. **API Layer**: FastAPI endpoints handle requests and responses
2. **Authentication**: JWT middleware validates tokens and extracts user identity
3. **Authorization**: Service layer enforces user-specific access controls
4. **Data Layer**: SQLModel ORM manages database operations with Neon PostgreSQL
5. **Models**: Task and User entities with validation and relationships