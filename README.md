# Todo App - Full Stack Implementation

This is the complete Todo application with both backend API and frontend UI, providing secure authentication and task management services.

## Features

- Secure user authentication with JWT tokens
- User-specific task management with full CRUD operations
- Responsive UI for task management
- Secure API communication with proper authorization
- Multi-user support with data isolation
- Next.js 16+ with App Router architecture
- Better Auth integration for authentication
- JWT-based authorization with user-specific access controls
- Input validation and sanitization
- Comprehensive error handling
- Responsive design for mobile and desktop

## Tech Stack

- **Frontend**: Next.js 16+, React 18+, TypeScript 5+, Tailwind CSS
- **Backend**: Python 3.11, FastAPI, SQLModel
- **Database**: Neon Serverless PostgreSQL
- **Authentication**: Better Auth with JWT
- **Forms**: React Hook Form with Zod validation
- **Data Fetching**: SWR for React
- **Security**: bcrypt password hashing, python-jose JWT signing

## Architecture

The application follows a microservice architecture with:

- **Frontend**: Next.js application with authentication components
- **Backend**: FastAPI application with authentication endpoints and middleware

### Backend Structure

```
backend/
├── src/
│   ├── models/           # Database models (User, JWT Token, Session, Security Event)
│   ├── utils/            # Utility functions (JWT, password hashing, session)
│   ├── config/           # Configuration and settings
│   ├── services/         # Business logic (auth, security)
│   ├── api/              # API routes and middleware
│   │   ├── middleware/   # Authentication middleware
│   │   └── auth_router.py # Authentication routes
│   └── main.py           # Application entry point
```

### Frontend Structure

```
frontend/
├── src/
│   ├── pages/            # Next.js pages (login, register, index)
│   ├── components/       # Reusable components (auth forms)
│   ├── services/         # API and auth services
│   ├── lib/              # Libraries (Better Auth config)
│   └── styles/           # Global styles
```

## Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment and install dependencies:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
# Edit .env with your actual configuration
```

4. Run the application:
```bash
uvicorn src.main:app --reload --port 8000
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
# Edit .env with your actual configuration
```

4. Run the development server:
```bash
npm run dev
```

## API Endpoints

### Authentication Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token
- `POST /api/auth/logout` - Logout user

### Protected Endpoints

- `GET /api/protected-route` - Example protected route requiring authentication

## Security Features

1. **JWT Authentication**: All protected routes require valid JWT tokens
2. **Rate Limiting**: Prevents brute force attacks on login endpoints
3. **Input Validation**: Comprehensive validation of all user inputs
4. **Password Hashing**: bcrypt for secure password storage
5. **Session Management**: Proper session validation and cleanup
6. **Security Logging**: All authentication events are logged

## Environment Variables

### Backend (.env)

- `BETTER_AUTH_SECRET` - Secret key for Better Auth
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET_KEY` - Secret key for JWT signing
- `ALGORITHM` - Algorithm for JWT (default: HS256)
- `ACCESS_TOKEN_EXPIRE_MINUTES` - Token expiration time

### Frontend (.env)

- `NEXT_PUBLIC_BETTER_AUTH_URL` - Backend URL for Better Auth
- `NEXT_PUBLIC_API_BASE_URL` - Backend API base URL

## Testing

To run the authentication flow test:

```bash
python test_auth_flow.py
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.