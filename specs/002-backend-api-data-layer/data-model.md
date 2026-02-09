# Data Model: Backend API & Data Layer

## Task Entity

**Fields:**
- `id` (str): Unique identifier for the task (primary key)
- `title` (str): Task title/description (required, max length 200)
- `description` (str): Detailed task description (optional, max length 1000)
- `completed` (bool): Whether the task is completed (default: False)
- `user_id` (str): Reference to the user who owns the task (foreign key)
- `created_at` (datetime): Timestamp when task was created
- `updated_at` (datetime): Timestamp when task was last updated
- `completed_at` (datetime): Timestamp when task was marked as completed (nullable)

**Validation Rules:**
- Title must be 1-200 characters
- Description must be 0-1000 characters if provided
- User ID must reference an existing user
- Task cannot be marked as completed in the past

**Relationships:**
- Many-to-one with User (one user can have many tasks)

## User Entity (Reference to existing from Spec 1)

**Fields:**
- `id` (str): Unique identifier for the user (primary key)
- `email` (str): User's email address (unique, required)
- `password_hash` (str): Hashed password for authentication
- `created_at` (datetime): Account creation timestamp
- `updated_at` (datetime): Last account update timestamp
- `email_verified` (bool): Whether the user's email has been verified

**Validation Rules:**
- Email must be valid format and unique
- Password must meet security requirements (handled in Spec 1)

**Relationships:**
- One-to-many with Task (one user can own many tasks)

## Task Category Entity (Optional Enhancement)

**Fields:**
- `id` (str): Unique identifier for the category (primary key)
- `name` (str): Category name (required, unique)
- `color` (str): Color code for category display (optional)
- `user_id` (str): Reference to the user who owns the category (foreign key)
- `created_at` (datetime): Timestamp when category was created

**Validation Rules:**
- Name must be 1-50 characters
- User ID must reference an existing user
- Category name must be unique per user

**Relationships:**
- Many-to-one with User
- Many-to-many with Task (optional relationship)