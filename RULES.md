# UpSqool API Development Rules

This document outlines the architecture, standards, and best practices for developing the UpSqool Node.js/Express API.

## 1. Tech Stack Overview
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize (`pg` and `pg-hstore`)
- **Authentication**: Supabase Auth
- **Environment Management**: `dotenv`

## 2. Directory Structure & Responsibilities
- `server.js`: Application entry point. Handles Express initialization, middleware setup, route mounting, and database connection.
- `config/`: Contains connection logic (e.g., `database.js` for Sequelize, `supabase.js` for Supabase client).
- `models/`: Sequelize model definitions. **Rule:** All models must be registered and relationships defined in `models/index.js`. Always import models from `models/index.js` using the capitalized export keys (e.g., `const { PROFILE, CHILD } = require('../models');`).
- `controllers/`: Business logic. Keep these slim by offloading complex operations to utils/services if needed. Controllers handle `req`/`res` and error catching.
- `routes/`: Route definitions mapped to controllers. **Rule:** Always group routes by feature in individual files and mount them in `routes/index.js`.
- `middleware/`: Express middleware. Contains logic for error handling (`errorHandler.js`), authentication (`authMiddleware.js`), and RBAC (`roleMiddleware.js`).
- `utils/`: Reusable helper functions (e.g., `idGenerator.js`).

## 3. API Guidelines

### 3.1 Response Formatting
Always adhere to a consistent response format. For successful requests, return the data or a success flag. For errors, rely on the global error handler where possible, or format explicitly:
```json
{
  "success": false,
  "message": "Human readable error message",
  "stack": "..." // Only in development
}
```

### 3.2 Error Handling
- Never leave a Promise unhandled. Wrap all async controller functions in `try...catch` blocks.
- Pass unhandled exceptions to Express's `next(error)` or return a standard `500` error using `res.status(500).json({ error: err.message })`.
- Rely on `middleware/errorHandler.js` for centralized error logging.

### 3.3 Database Operations
- **ORM strictly:** Use Sequelize for all queries. Do not use raw SQL queries unless absolutely necessary for performance optimization.
- **Associations:** Respect the associations defined in `models/index.js` (e.g., `PROFILE.hasMany(CHILD)`). Use `include` options in Sequelize queries to eagerly load relations instead of making multiple trips to the database.

### 3.4 Authentication & Authorization
- **Supabase is the Source of Truth:** UpSqool relies on Supabase for Auth (`authMiddleware.js`). All secure routes must pass through this middleware.
- **Roles:** Use `roleMiddleware.js` to protect admin or parent-specific routes.

## 4. Known Gotchas & Bugs
> [!WARNING]
> **Legacy Code Notice:** Some controllers (e.g., `AuthController.js`) currently contain references to legacy models like `User` and `SubAdmin` which do not exist in the current `models/index.js` export structure. When refactoring or adding endpoints, always verify that destructured models actually exist in `models/index.js` (e.g., `PROFILE`, `CHILD`, `ACTIVITY`, etc.).
