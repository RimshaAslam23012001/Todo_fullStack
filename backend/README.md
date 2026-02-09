# Todo App Backend API

This is the backend API for the Todo application, providing secure authentication and task management services.

## Features

- JWT-based authentication with registration and login
- User-specific task management
- Secure API endpoints with proper authorization
- PostgreSQL database integration with Neon
- FastAPI framework with automatic documentation

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Authenticate user and return JWT token
- `POST /api/auth/logout` - Invalidate user session

### Task Management

- `GET /api/users/{user_id}/tasks` - Get all tasks for a user
- `POST /api/users/{user_id}/tasks` - Create a new task
- `GET /api/users/{user_id}/tasks/{id}` - Get a specific task
- `PUT /api/users/{user_id}/tasks/{id}` - Update a task
- `DELETE /api/users/{user_id}/tasks/{id}` - Delete a task
- `PATCH /api/users/{user_id}/tasks/{id}/complete` - Toggle task completion

## Getting Started

### Prerequisites

- Python 3.11+
- PostgreSQL-compatible database (Neon Serverless PostgreSQL recommended)

### Installation

1. Clone the repository
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your actual configuration
   ```
5. Run the application:
   ```bash
   uvicorn src.main:app --reload --port 8000
   ```

## Environment Variables

- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET_KEY` - Secret key for JWT signing (use a strong random key)
- `ALGORITHM` - JWT algorithm (default: HS256)
- `ACCESS_TOKEN_EXPIRE_MINUTES` - Token expiration time (default: 30)
- `DEBUG` - Enable/disable debug mode (default: False)

## Security

This API implements several security measures:

- JWT-based authentication for all protected endpoints
- User-specific access controls to prevent cross-user data access
- Input validation and sanitization
- Proper error handling with appropriate HTTP status codes
- Comprehensive logging of authentication events

## Testing

Run the test suite:
```bash
pytest
```