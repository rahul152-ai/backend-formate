# Naming Conventions — Backend ✅

This document describes naming conventions for backend services (Node.js/TypeScript/SQL). Use these rules to keep server code, database schemas, and APIs consistent and easy to navigate.

---

## 1. Case styles

### PascalCase

- Use **PascalCase** for **class names**, **controllers**, **service classes**, **DTOs**, and **error types**.
- Examples: `UserService`, `AuthController`, `CreateUserDto`

### lowerCamelCase

- Use **lowerCamelCase** for **variables**, **function names**, and **method names**.
- Examples: `getUser`, `totalCount`, `validateInput`

### snake_case 🐍

- Use **snake_case** for **database table names** (use plural) and **column names**.
- Examples: `users`, `first_name`, `created_at`

### kebab-case 🔗

- Use **kebab-case** for **file and folder names** and **HTTP URL paths**.
- Prefer a filename pattern that includes the file role: `user.controller.ts`, `auth.service.ts`, `user.repository.ts`.
- Examples: `user.controller.ts`, `db-migrations`, `/users`, `/users/:id/orders`

### UPPER_SNAKE_CASE

- Use **UPPER_SNAKE_CASE** for **constants** and **environment variables**.
- Examples: `MAX_RETRIES`, `DATABASE_URL`, `NODE_ENV`

---

## 2. Practical rules 🔧

- File names should reflect their primary export and include a suffix for role: `.controller`, `.service`, `.repository`, `.middleware`, `.dto`, `.spec`.
- Tests should mirror source files and use `.spec.ts` or `.test.ts` (e.g., `user.service.spec.ts`).
- DB migrations: use a timestamp prefix and descriptive action: `20260202_add_users.sql` or `20260202_add_users.ts`.
- API routes: use plural nouns and kebab-case for endpoints (`/users`, `/orders`).
- Keep names short but descriptive; avoid unclear abbreviations.

---

## 3. Examples

- Files: `user.controller.ts`, `user.service.ts`, `user.repository.ts`, `auth.middleware.ts`
- Folders: `controllers`, `services`, `repositories`, `db-migrations`
- Database: table `users`, columns `first_name`, `created_at`
- Environment constants: `PORT`, `DATABASE_URL`
- Tests: `user.service.spec.ts`

---

> Need this applied to the project README or saved as `README.md`? Also tell me if you use **JavaScript** or **TypeScript** so I can adjust file-extension examples accordingly. ✨
