---
name: database-schema-design
description: Design and manage database schemas, tables, and migrations following best practices. Use for backend and data-driven applications.
---

# Database Schema Design

## Instructions

1. **Schema planning**
   - Identify core entities
   - Define relationships (1–1, 1–N, N–N)
   - Normalize data appropriately

2. **Table creation**
   - Use clear, consistent naming
   - Define primary and foreign keys
   - Choose correct data types
   - Apply constraints (NOT NULL, UNIQUE, CHECK)

3. **Migrations**
   - Create reversible migrations
   - Track schema changes incrementally
   - Avoid destructive changes without backups
   - Keep migrations idempotent

4. **Indexing & performance**
   - Add indexes for frequently queried columns
   - Avoid over-indexing
   - Consider query patterns early

## Best Practices
- Prefer explicit schema over implicit behavior
- Use consistent naming conventions (e.g., snake_case)
- Keep migrations small and focused
- Document schema decisions and trade-offs
- Design with future scalability in mind

## Example Structure
```sql
-- users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- posts table
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  title VARCHAR(200) NOT NULL,
  content TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
