# Validation Rules — Backend ✅

Validate input in every controller or middleware that accepts user data — params, query, body, and headers. Early validation prevents invalid or malicious data from reaching business logic.

---

## Recommended libraries

- express-validator (lightweight, middleware-friendly)
- Joi or Yup (schema-based validation)
- Zod (TypeScript-first schema validation)
- class-validator + class-transformer (DTO-based validation for TypeScript)

---

## Best practices

- Validate at the HTTP boundary and re-check domain invariants in services.
- Keep validation logic declarative and reusable (schemas or DTOs).
- Strip unknown fields and sanitize inputs where appropriate.
- Return structured errors with machine-friendly codes and user-friendly messages.

---

## Error format (recommended)

- Use 400 Bad Request for validation errors.

````json
{
  "status": "error",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format",
      "code": "INVALID_EMAIL"
    }
  ]
}
# OR
```json
{
  "status": "error",
  "message": "error message"
}
````

---

## File & naming conventions

- `user.validator.js` / `user.validation.js` for validators
- Schema names: `createUserSchema`, `updateUserSchema`
- Middlewares: `validateRequest(schema)` / `validateBody(schema)`

---

## Examples

### express-validator (middleware)

```js
// validators/user.validator.js
const { body } = require("express-validator");

const createUserRules = [
  body("email").isEmail().withMessage("Invalid email"),
  body("password").isLength({ min: 8 }).withMessage("Password too short"),
  body("firstName").optional().isString().trim().isLength({ max: 50 }),
];

module.exports = { createUserRules };

// middleware to handle result
const { validationResult } = require("express-validator");
function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: "error",
      errors: errors.array().map((e) => ({ field: e.param, message: e.msg })),
    });
  }
  next();
}
```

### Joi (schema example)

```js
const Joi = require("joi");
const createUserSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
});
```

---

## Security & sanitization

- Limit request body size and depth, reject unexpected fields.
- Validate file uploads (size & mime type) and scan if needed.
- Avoid executing or storing raw HTML without sanitization.

---

## Testing

- Unit-test validators with valid/invalid cases.
- Integration-test that validation errors return consistent 400 payloads.

---

If you prefer, I can add a TypeScript-specific DTO example (class-validator) or a Zod-based example. Which library and language (JS/TS) do you use? ✨
