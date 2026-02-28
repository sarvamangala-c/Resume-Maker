import express from "express";
import { dbConnection } from "./database/dbconnection.js";
import dotenv from "dotenv";
import messageRouter from "./router/messageRouter.js";
import userRouter from "./router/userRouter.js";
import pageRouter from "./router/pageRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import { errorMiddleware } from "./middleware/error.js";

const app = express();

dotenv.config({ path: "./src/config/config.env" });

app.use(
  cors({
    origin: [process.env.FRONTEND_URL],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Resume Maker Backend API",
    version: "1.0.0",
    endpoints: {
      test: "GET /api/v1/page/test",
      dbStatus: "GET /api/v1/page/db-status",
      createUser: "POST /api/v1/page/create-user",
      users: "GET /api/v1/page/users",
      testLogin: "POST /api/v1/page/test-login",
      realLogin: "POST /api/v1/page/login-home"
    }
  });
});

app.use("/api/v1/message", messageRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/page", pageRouter);

// Error handling middleware (must be last)
app.use(errorMiddleware);

await dbConnection();

export default app;
