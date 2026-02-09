# Data Model: Frontend Application & Integration

## User Session Entity

**Fields:**
- `id` (string): Unique identifier for the session
- `userId` (string): Reference to the authenticated user
- `token` (string): JWT token for API authentication
- `createdAt` (Date): When the session was created
- `expiresAt` (Date): When the session expires
- `deviceInfo` (string): Information about the device used (optional)

**Validation Rules:**
- Session must be associated with a valid authenticated user
- Token must be a valid JWT format
- Expiration time must be in the future
- Device info should be sanitized if provided

**Relationships:**
- Many-to-one with User (one user can have multiple concurrent sessions)

## Task Entity (Frontend Representation)

**Fields:**
- `id` (string): Unique identifier for the task
- `title` (string): Task title/description (required, 1-200 characters)
- `description` (string): Detailed task description (optional, 0-1000 characters)
- `completed` (boolean): Whether the task is completed (default: false)
- `userId` (string): Reference to the user who owns the task
- `createdAt` (Date): When task was created
- `updatedAt` (Date): When task was last updated
- `completedAt` (Date): When task was marked as completed (nullable)

**Validation Rules:**
- Title must be 1-200 characters
- Description must be 0-1000 characters if provided
- User ID must reference an authenticated user
- Task cannot be marked as completed in the past
- Only the owning user can modify the task

**Relationships:**
- Many-to-one with User (one user can have many tasks)

## API Request Entity

**Fields:**
- `id` (string): Unique identifier for the request
- `url` (string): The API endpoint URL
- `method` (string): HTTP method (GET, POST, PUT, DELETE, PATCH)
- `headers` (Record<string, string>): HTTP headers including authorization
- `body` (any): Request payload (for POST/PUT/PATCH requests)
- `timestamp` (Date): When the request was initiated
- `responseStatus` (number): HTTP status code from response
- `responseTime` (number): Time taken for the request in milliseconds

**Validation Rules:**
- URL must be a valid API endpoint
- Method must be a valid HTTP method
- Headers must include proper authorization for authenticated requests
- Response status must be checked for error conditions

**Relationships:**
- Associated with User Session (requests are made in context of authenticated session)

## Security Event Entity

**Fields:**
- `id` (string): Unique identifier for the event
- `eventType` (string): Type of security event (login, logout, failed_attempt, etc.)
- `userId` (string): User associated with the event (if available)
- `timestamp` (Date): When the event occurred
- `ipAddress` (string): IP address of the request (captured from backend)
- `userAgent` (string): Browser/device information (captured from backend)
- `success` (boolean): Whether the authentication attempt was successful

**Validation Rules:**
- All security events must be logged
- Critical events trigger alerts
- Events must be immutable after creation

**Relationships:**
- Optional many-to-one with User (some events occur without user context)