---
name: backend-router
description: Generate backend API routers that handle requests and responses and connect to a database. Use for scalable backend services.
---

# Backend Router Development

## Instructions

1. **Router structure**
   - Define clear route groups (e.g., `/users`, `/tasks`)
   - Separate routing from business logic
   - Follow RESTful naming conventions

2. **Request & Response handling**
   - Validate incoming request data
   - Handle success and error responses consistently
   - Use appropriate HTTP status codes

3. **Database connection**
   - Initialize and reuse database connections
   - Perform CRUD operations
   - Gracefully handle database errors

## Best Practices
- Keep routes thin; move logic to service layers
- Use `async/await` for all I/O operations
- Centralize error handling
- Maintain a consistent response schema
- Avoid direct database logic inside route handlers

## Example Structure
```js
import express from "express";
import { getItems, createItem } from "../services/itemService.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const items = await getItems();
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const item = await createItem(req.body);
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

export default router;
