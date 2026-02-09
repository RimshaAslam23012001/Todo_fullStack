# Frontend API Contracts

## Authentication API Contracts

### Registration Endpoint
```
POST /api/auth/register
Request:
{
  "email": "user@example.com",
  "password": "securePassword123"
}

Response (200):
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "user-uuid",
    "email": "user@example.com",
    "created_at": "2026-01-26T10:00:00Z"
  }
}

Response (409):
{
  "success": false,
  "message": "Email already registered"
}
```

### Login Endpoint
```
POST /api/auth/login
Request:
{
  "email": "user@example.com",
  "password": "securePassword123"
}

Response (200):
{
  "success": true,
  "message": "Login successful",
  "token": "jwt-token-string",
  "user": {
    "id": "user-uuid",
    "email": "user@example.com",
    "created_at": "2026-01-26T10:00:00Z"
  }
}

Response (401):
{
  "success": false,
  "message": "Invalid credentials"
}
```

### Task Management API Contracts

#### Get User's Tasks
```
GET /api/{user_id}/tasks
Headers:
  Authorization: Bearer {jwt_token}

Response (200):
[
  {
    "id": "task-uuid",
    "title": "Task Title",
    "description": "Task description",
    "completed": false,
    "user_id": "user-uuid",
    "created_at": "2026-01-26T10:00:00Z",
    "updated_at": "2026-01-26T10:00:00Z",
    "completed_at": null
  }
]

Response (401/403):
{
  "detail": "Unauthorized or access denied"
}
```

#### Create Task
```
POST /api/{user_id}/tasks
Headers:
  Authorization: Bearer {jwt_token}
  Content-Type: application/json

Request:
{
  "title": "New Task",
  "description": "Task description",
  "completed": false
}

Response (201):
{
  "id": "task-uuid",
  "title": "New Task",
  "description": "Task description",
  "completed": false,
  "user_id": "user-uuid",
  "created_at": "2026-01-26T10:00:00Z",
  "updated_at": "2026-01-26T10:00:00Z",
  "completed_at": null
}

Response (401/403):
{
  "detail": "Unauthorized or access denied"
}
```

#### Update Task
```
PUT /api/{user_id}/tasks/{task_id}
Headers:
  Authorization: Bearer {jwt_token}
  Content-Type: application/json

Request:
{
  "title": "Updated Task",
  "description": "Updated description",
  "completed": true
}

Response (200):
{
  "id": "task-uuid",
  "title": "Updated Task",
  "description": "Updated description",
  "completed": true,
  "user_id": "user-uuid",
  "created_at": "2026-01-26T10:00:00Z",
  "updated_at": "2026-01-26T11:00:00Z",
  "completed_at": "2026-01-26T11:00:00Z"
}

Response (401/403/404):
{
  "detail": "Unauthorized, access denied, or task not found"
}
```

#### Delete Task
```
DELETE /api/{user_id}/tasks/{task_id}
Headers:
  Authorization: Bearer {jwt_token}

Response (200):
{
  "success": true
}

Response (401/403/404):
{
  "detail": "Unauthorized, access denied, or task not found"
}
```

#### Toggle Task Completion
```
PATCH /api/{user_id}/tasks/{task_id}/complete
Headers:
  Authorization: Bearer {jwt_token}

Response (200):
{
  "id": "task-uuid",
  "title": "Task Title",
  "description": "Task description",
  "completed": true,
  "user_id": "user-uuid",
  "created_at": "2026-01-26T10:00:00Z",
  "updated_at": "2026-01-26T11:00:00Z",
  "completed_at": "2026-01-26T11:00:00Z"
}

Response (401/403/404):
{
  "detail": "Unauthorized, access denied, or task not found"
}
```