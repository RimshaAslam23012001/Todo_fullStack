---
name: auth-skill
description: Implement secure authentication systems including signup, login, password hashing, JWT tokens, and Better Auth integration.
---

# Authentication Skill

## Instructions

1. **User Signup**
   - Validate input (email, password, username)
   - Hash passwords securely before storage
   - Prevent duplicate accounts

2. **User Sign In**
   - Verify credentials against hashed passwords
   - Handle invalid login attempts gracefully
   - Return authentication tokens on success

3. **Password Security**
   - Use modern hashing algorithms (bcrypt / argon2)
   - Never store plain-text passwords
   - Support password updates and resets

4. **JWT Authentication**
   - Generate access tokens with expiration
   - Sign tokens using a secure secret
   - Verify tokens on protected routes

5. **Better Auth Integration**
   - Configure Better Auth providers
   - Use built-in session and token handling
   - Integrate middleware for route protection

## Best Practices
- Always hash and salt passwords
- Use short-lived JWT access tokens
- Store secrets in environment variables
- Implement proper error messages (no sensitive leaks)
- Secure routes with authentication middleware

## Example Structure
```ts
// signup
const hashedPassword = await hash(password);
await createUser({ email, hashedPassword });

// signin
const isValid = await verify(password, user.hashedPassword);
const token = generateJWT({ userId: user.id });

// protected route
app.get("/profile", authMiddleware, handler);
