# Data Model: Authentication & Security Foundation

## User Entity

**Fields:**
- `id` (string): Unique identifier for the user
- `email` (string): User's email address (unique, required)
- `password_hash` (string): Hashed password for authentication
- `created_at` (timestamp): Account creation timestamp
- `updated_at` (timestamp): Last account update timestamp
- `email_verified` (boolean): Whether the user's email has been verified

**Validation Rules:**
- Email must be valid format and unique
- Password must meet security requirements (length, complexity)
- Email verification required before full account activation

**Relationships:**
- One-to-many with user sessions
- One-to-many with user-specific data records

## JWT Token Entity

**Fields:**
- `token` (string): The JWT token string
- `user_id` (string): Reference to the user who owns the token
- `expires_at` (timestamp): Expiration time for the token
- `issued_at` (timestamp): Time the token was issued
- `type` (string): Type of token (e.g., "access", "refresh")

**State Transitions:**
- Active → Expired (when expires_at is reached)
- Active → Revoked (when user logs out)

**Validation Rules:**
- Token must be properly formatted JWT
- Expiration time must be in the future
- User must exist and be active

## Authentication Session Entity

**Fields:**
- `id` (string): Unique session identifier
- `user_id` (string): Reference to the authenticated user
- `jwt_token` (string): Associated JWT token
- `created_at` (timestamp): Session creation time
- `last_accessed` (timestamp): Time of last activity
- `expires_at` (timestamp): Session expiration time
- `device_info` (string): Information about the device used

**Validation Rules:**
- Session must be associated with a valid user
- Session expiration must be within acceptable limits
- Device information should be recorded for security monitoring

## Security Event Entity

**Fields:**
- `id` (string): Unique event identifier
- `event_type` (string): Type of security event (login, logout, failed_attempt, etc.)
- `user_id` (string): User associated with the event (if available)
- `timestamp` (timestamp): When the event occurred
- `ip_address` (string): IP address of the request
- `user_agent` (string): Browser/device information
- `success` (boolean): Whether the authentication attempt was successful

**Validation Rules:**
- All security events must be logged
- Critical events trigger alerts
- Events must be immutable after creation