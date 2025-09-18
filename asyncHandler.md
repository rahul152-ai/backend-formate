An **async handler** is a higher-order function that wraps an asynchronous Express route to automatically catch any errors and pass them to the error-handling middleware.

**Why use it?**
It prevents your application from crashing due to unhandled promise rejections and keeps your code clean by eliminating repetitive `try...catch` blocks in every async route.

**Example**

Without an async handler:

```javascript
app.get('/users', async (req, res, next) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    next(err); // Must manually catch and pass errors
  }
});
```

With an async handler:

```javascript
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

app.get('/users', asyncHandler(async (req, res, next) => {
  const users = await User.find();
  res.json(users); // Errors are automatically caught
}));
```

Using `asyncHandler` centralizes error management and makes your code more robust and maintainable.