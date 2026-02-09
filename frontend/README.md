# Todo App Frontend

This is the frontend application for the Todo application, built with Next.js 16+ and integrated with Better Auth for secure user authentication.

## Features

- Secure user authentication with Better Auth UI
- Task management with full CRUD operations
- JWT token management for API communication
- Responsive design for desktop and mobile
- User-specific access controls
- Real-time synchronization with backend API

## Tech Stack

- **Framework**: Next.js 16+ (App Router)
- **Language**: TypeScript 5+
- **Styling**: Tailwind CSS
- **Authentication**: Better Auth
- **Forms**: React Hook Form with Zod validation
- **Data Fetching**: SWR
- **UI Components**: Custom-built with Tailwind CSS

## Setup

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create environment configuration:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your actual configuration
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

## Environment Variables

- `NEXT_PUBLIC_API_BASE_URL`: Backend API base URL
- `NEXT_PUBLIC_BETTER_AUTH_URL`: Better Auth endpoint URL
- `NEXT_PUBLIC_JWT_SECRET`: JWT secret key (should match backend)

## API Integration

The frontend communicates with the backend API using JWT tokens for authentication. All API requests automatically include the authorization header when a user is authenticated.

## Architecture

The frontend follows a modular architecture:

- `app/` - Next.js App Router pages and layouts
- `components/` - Reusable UI components organized by feature
- `services/` - API and authentication service utilities
- `hooks/` - Custom React hooks for state management
- `lib/` - Utility functions and configurations
- `types/` - TypeScript type definitions

## Security

- JWT tokens are stored securely in browser local storage
- All API requests include proper authentication headers
- User-specific access controls prevent cross-user data access
- Input validation and sanitization on all forms

## Responsive Design

The application uses Tailwind CSS utility classes to provide responsive layouts that work on mobile, tablet, and desktop devices.