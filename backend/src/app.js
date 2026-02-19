import express from "express";
import morgan from "morgan";
import AppError from "./utils/app.error.js";
import chatRouter from "./routes/chat.router.js";
import globalErrorController from "./controllers/error.controller.js";
const app = express();

app.use(express.json());
app.set("query parser", "extended");

if (process.env.NODE_ENV === "development") app.use(morgan("dev"));
else app.use(morgan("combined"));

// Routes
app.use("/api/v1/chat", chatRouter);

// Invalid Route
app.all("*splat", (req, res, next) => {
  next(new AppError(`${req.originalUrl} Doesn't Exist`, 404));
});

// Error Handling
app.use(globalErrorController);

export default app;
