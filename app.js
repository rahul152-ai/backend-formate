const express = require("express"); //importing express
const app = express();

const AppError = require("./AppError");
const { errorMiddleware } = require("./ERROR_MIDDLEWARE"); //importing error middleware





// HANDLING UNHANDLED ROUTES
app.all("/{*splat}", (req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
  });



// ALWAYS USE ERROR MIDDLEWARE AT THE END OF THE MIDDLEWARE STACK
app.use(errorMiddleware);