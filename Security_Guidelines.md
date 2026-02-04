# Backend Rules & Security Guidelines

This document defines mandatory backend rules and shared utilities that must be followed across all services.

---

## 1. Rate Limiting 🔧

### Purpose

Protect APIs from abuse, brute-force attacks, and accidental overload.

### Rules

- **Apply rate limiting globally**
- **Add stricter limits** on sensitive APIs (login, OTP, forgot password)
- **Use Redis** as a shared store (important for horizontal scaling)

### Implementation

File: `middlewares/rateLimiter.js`

```js
// middlewares/rateLimiter.js
import rateLimit from "express-rate-limit";
import RedisStore from "rate-limit-redis";
import Redis from "ioredis";

const redisClient = new Redis(process.env.REDIS_URL);

export const globalRateLimiter = rateLimit({
  store: new RedisStore({
    sendCommand: (...args) => redisClient.call(...args),
  }),
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300, // max requests per IP
  standardHeaders: true,
  legacyHeaders: false,
});

export const authRateLimiter = rateLimit({
  store: new RedisStore({
    sendCommand: (...args) => redisClient.call(...args),
  }),
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 10, // login / otp attempts
});
```

#### Usage

```js
// app.js
app.use(globalRateLimiter);
app.use("/api/auth", authRateLimiter);
```

---

## 2. Parameter Pollution Protection 🛡️

### Purpose

Prevent HTTP Parameter Pollution (HPP) attacks where multiple query params with the same key are sent.

### Rules

- **Always sanitize query parameters**
- **Reject or normalize** duplicate parameters

### Implementation

File: `middlewares/hppProtection.js`

```js
// middlewares/hppProtection.js
import hpp from "hpp";

export const hppProtection = hpp({
  whitelist: ["agentGroup", "status", "role"],
});
```

#### Usage

```js
app.use(hppProtection);
```

---

> **Note:** Ensure dependencies (`express-rate-limit`, `rate-limit-redis`, `ioredis`, `hpp`) are installed and tested in staging before deploying to production.

---
