// import AppError from "../utils/app.error.js";

// eslint-disable-next-line no-unused-vars
const globalErrorController = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  if (process.env.NODE_ENV === "development") {
    return sendErrorDevelopment(err, res);
  }

  let error = { ...err };
  sendErrorProduction(error, res);
};

export default globalErrorController;

// Development Error Handling
function sendErrorDevelopment(err, res) {
  console.log(err);
  res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
    error: err,
    stack: err.stack,
  });
}

// Production Custom Error Handling
function sendErrorProduction(err, res) {
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }

  // Programming / unknown error → hide details
  console.error("UNEXPECTED ERROR:", err);

  res.status(500).json({
    status: "error",
    message: "Something went very wrong",
  });
}
