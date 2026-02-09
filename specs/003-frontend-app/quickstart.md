# Quickstart Guide: Frontend Application & Integration

## Prerequisites
- Node.js 18+ with npm/yarn/pnpm
- Backend API running with authentication endpoints
- Environment variables configured for API endpoints

## Setup

### 1. Environment Variables
```bash
# Frontend (.env.local)
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8000
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret-from-backend
```

### 2. Frontend Installation
```bash
cd frontend
npm install
# or
yarn install
# or
pnpm install
```

## Running the Application

### Development
```bash
cd frontend
npm run dev
# or
yarn dev
# or
pnpm dev
```

Application will be available at `http://localhost:3000`

## API Integration

### Authentication Flow
1. User registers via Better Auth UI (`/register`)
2. User logs in via Better Auth UI (`/login`)
3. JWT token is stored in browser local storage
4. All subsequent API requests include `Authorization: Bearer {token}` header

### Task Management API
```typescript
// Example API usage with proper authentication
import apiClient from '../services/api-client';

// Get user's tasks
const tasks = await apiClient.get(`/api/${userId}/tasks`);

// Create a new task
const newTask = await apiClient.post(`/api/${userId}/tasks`, {
  title: 'New Task',
  description: 'Task description',
  completed: false
});

// Update a task
const updatedTask = await apiClient.put(`/api/${userId}/tasks/${taskId}`, {
  title: 'Updated Task',
  description: 'Updated description',
  completed: true
});

// Delete a task
await apiClient.delete(`/api/${userId}/tasks/${taskId}`);

// Toggle task completion
const toggledTask = await apiClient.patch(`/api/${userId}/tasks/${taskId}/complete`);
```

### Error Handling
- Authentication failures return 401 Unauthorized
- Authorization failures return 403 Forbidden
- Missing resources return 404 Not Found
- Validation errors return 422 Unprocessable Entity
- Network errors are caught and handled gracefully

## Architecture Overview

1. **Authentication Layer**: Better Auth handles user registration/login with JWT token management
2. **API Layer**: API client automatically attaches JWT tokens to requests
3. **Service Layer**: Business logic for task management operations
4. **Component Layer**: Reusable UI components for task management
5. **Hook Layer**: Custom React hooks for authentication state management