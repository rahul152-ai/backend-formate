### Backend Constants Guide

This document centralizes all constant values used across the project to avoid magic numbers and strings in the codebase.

## Benefits:
- **Single Source of Truth**: Modify values in one place
- **Easy Maintenance**: Other developers can easily understand and modify
- **Type Safety**: Prevents typos and ensures consistency
- **Documentation**: Self-documenting code with meaningful names

---

### 1. General Constants

```javascript
const SERVICE_NAME = 'MyAwesomeApp';
const API_VERSION = 'v1';
const PAGINATION_LIMIT = 20;
const UPLOAD_MAX_SIZE_MB = 5;
```

**Use Cases:**
- `SERVICE_NAME`: Logging, error messages, API responses
- `API_VERSION`: Route prefixes (`/api/v1/users`)
- `PAGINATION_LIMIT`: Database queries, frontend pagination
- `UPLOAD_MAX_SIZE_MB`: File validation middleware

---

### 2. Enums (Fixed Values)

```javascript
const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  GUEST: 'guest'
};

const ORDER_STATUS = {
  PENDING: 'pending',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered'
};

const TASK_PRIORITY = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low'
};
```

**Use Cases:**
- `USER_ROLES`: Authorization middleware, role-based access control
- `ORDER_STATUS`: Order tracking, status updates, notifications
- `TASK_PRIORITY`: Task scheduling, queue management, UI indicators

---

### 3. Expiry Times (in seconds)

```javascript
const JWT_EXPIRY_TOKEN = 3600;        // 1 hour
const CACHE_TTL_PRODUCTS = 300;       // 5 minutes
const SESSION_TTL = 86400;            // 24 hours
```

**Use Cases:**
- `JWT_EXPIRY_TOKEN`: JWT token generation, authentication middleware
- `CACHE_TTL_PRODUCTS`: Redis caching, API response caching
- `SESSION_TTL`: Session management, user login persistence

---

### 4. API & Database

```javascript
const API_KEY_HEADER = 'X-API-Key';
const DB_COLLECTION_USERS = 'users';
const REDIS_KEY_PREFIX_SESSIONS = 'sess:';
const RATE_LIMIT_MAX_REQUESTS = 100;
```

**Use Cases:**
- `API_KEY_HEADER`: API authentication, middleware validation
- `DB_COLLECTION_USERS`: Database queries, model definitions
- `REDIS_KEY_PREFIX_SESSIONS`: Redis key management, session storage
- `RATE_LIMIT_MAX_REQUESTS`: Rate limiting middleware, API protection

---

### Usage Example

```javascript
// constants.js
const constants = require('./constants');

// In your routes
app.get(`/api/${constants.API_VERSION}/users`, (req, res) => {
  // Use constants instead of magic strings
});

// In middleware
if (req.headers[constants.API_KEY_HEADER]) {
  // Validate API key
}

// In database queries
const users = await User.find().limit(constants.PAGINATION_LIMIT);
```

**Implementation:**
Create a `constants.js` file and export all constants for team-wide usage.