
/**
 * Error handling middleware
 * @param {Error} err - The error object
 * @param {Request} req - The request object
 * @param {Response} res - The response object
 * @param {Function} next - The next function
 */


const errorMiddleware = (err, req, res, next) => {
  // Enhanced error logging with request context
  console.error("Error occurred:", {
    message: err.message,
    statusCode: err.statusCode || 500,
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    timestamp: new Date().toISOString()
  });

  let statusCode = err.statusCode || 500;
  let status = err.status || "error";
  let isOperational = err.isOperational || false;
  // Handle different types of errors
  if (err?.code === "ENOTFOUND") {
    err.message = "Oops! Something went wrong. Please try again later";
    statusCode = 503;
    status = "error";
    isOperational = true;
  } else if (err?.code === 11000) {
    // for duplicate key errors
    statusCode = 400;
    isOperational = true;
    status = "fail";
    err.message = `Duplicate entry for ${Object.keys(err.keyValue)[0]}: ${
      err.keyValue[Object.keys(err.keyValue)[0]]
    }. Please choose another ${Object.keys(err.keyValue)[0]}.`;
  } else if (err?.code === "LIMIT_FILE_SIZE") {
    statusCode = 413;
    isOperational = true;
    status = "fail";
    err.message = `${err?.field} File size is too large. Please upload a smaller file.`;
  } else if (err?.name === "ValidationError") {
    // Mongoose validation errors
    statusCode = 400;
    isOperational = true;
    status = "fail";
    const message = Object.values(err.errors).map(val => val.message).join(', ');
    err.message = `Validation Error: ${message}`;
  } else if (err?.name === "CastError") {
    // Mongoose cast error (invalid ObjectId)
    statusCode = 400;
    isOperational = true;
    status = "fail";
    err.message = "Invalid ID format";
  } else if (err?.name === "JsonWebTokenError") {
    // JWT errors
    statusCode = 401;
    isOperational = true;
    status = "fail";
    err.message = "Invalid token";
  } else if (err?.name === "TokenExpiredError") {
    statusCode = 401;
    isOperational = true;
    status = "fail";
    err.message = "Token expired";
  } else if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    // JSON syntax errors
    statusCode = 400;
    isOperational = true;
    status = "fail";
    err.message = "Invalid JSON format";
  } else if (err?.code === "LIMIT_UNEXPECTED_FILE") {
    statusCode = 400;
    isOperational = true;
    status = "fail";
    err.message = "Unexpected file field";
  } else if (err?.name === "MongoNetworkError" || err?.name === "MongoTimeoutError") {
    statusCode = 503;
    status = "error";
    err.message = "Database connection error";
  } else if (err?.status === 429) {
    // Rate limiting errors
    statusCode = 429;
    status = "fail";
    err.message = "Too many requests";
    isOperational = true;
  }

  // Log error details in development environment
  if (process.env.NODE_ENV === "development") {
    // console.error("ERROR:development", err);
    return res.status(statusCode).json({
      status,
      message: err.message,
      stack: err.stack,
      details: err.details || null,
    });
  }

  // In production, do not leak stack trace to the client
  if (process.env.NODE_ENV === "production") {
    console.error("ERROR:production", err);
    if (err.isOperational) {
      return res.status(statusCode).json({
        status,
        message: err.message,
      });
    }

    // For unknown errors, send a generic message
    return res.status(500).json({
      status: "error",
      message: "Something went wrong!",
    });
  }
};

/**
 * Async error wrapper function
 * Catches async errors and passes them to error middleware
 * @param {Function} fn - The async function to wrap
 * @returns {Function} Wrapped function
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

module.exports = {
  errorMiddleware,
  asyncHandler
};
