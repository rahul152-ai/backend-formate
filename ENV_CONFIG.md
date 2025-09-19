Here's a concise version of the **Environment Configuration Guide** with a simplified example:

---

## Centralized Environment Configuration for Node.js

### Why Centralize Configuration?

Centralizing environment variables improves:

* **Performance**: Reduces repetitive `process.env` calls.
* **Consistency**: Ensures a single point for managing variables.
* **Type Safety**: Prevents errors with misnamed or missing variables.

---

### 1. `config/env.js` - Centralized Config File

```javascript
const dotenv = require('dotenv');
dotenv.config();

const requiredEnvVars = ['NODE_ENV', 'PORT', 'DATABASE_URL'];

const missingVars = requiredEnvVars.filter(v => !process.env[v]);
if (missingVars.length > 0) throw new Error(`Missing: ${missingVars.join(', ')}`);

module.exports = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 3000,
  DATABASE_URL: process.env.DATABASE_URL,
};
```

---

### 2. `.env.example` Template

```bash
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
```

---

### 3. Example Usage in App

**Main Application** (`app.js`):

```javascript
const express = require('express');
const config = require('./config/env');

const app = express();
app.listen(config.PORT, () => console.log(`Server running on port ${config.PORT}`));
```

**Database Connection** (`database.js`):

```javascript
const config = require('./config/env');
const mongoose = require('mongoose');

mongoose.connect(config.DATABASE_URL)
  .then(() => console.log('DB Connected'))
  .catch(err => console.error('DB Connection Error', err));
```

---

### Benefits:

* **Simplicity**: Centralizes management in one place.
* **Security**: Validates and ensures required variables are present.
* **Maintenance**: Easy to update for new developers.

---

### Best Practices:

1. **Validate** environment variables early.
2. **Secure** secrets like JWT keys and database credentials.
3. **Use different `.env` files** for different environments (development, production).

---

### Common Issues:

* **`process.env` returns `undefined`**: Ensure `.env` file exists and `dotenv.config()` is called.
* **Type Conversion**: Explicitly convert values like `PORT` to numbers if needed.

---

This method helps in organizing, securing, and maintaining environment variables across your Node.js application in a scalable way.
