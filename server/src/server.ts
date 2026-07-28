import "dotenv/config";
import express, { type Response, type Request } from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";

async function main() {
  const app = express();

  const allowedOrigins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
  ];

  app.use(cors({
    origin: (origin, callback) => {
      // allow requests with no origin (like mobile apps, curl, etc.)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, true);
    },
    credentials: true,
  }));

  app.use(express.json());
  app.use(cookieParser());

  app.get("/", (_req: Request, res: Response) => {
    return res.json({
      success: true,
      message: "Server is running",
    });
  });

  app.use("/api/auth", authRouter);

  const port = process.env.PORT || 8000;
  app.listen(port, () => {
    console.log(`Application running on port:${port}`);
  });

  // Connect to DB asynchronously so server stays up
  connectDB().catch((err) => {
    console.error("MongoDB initial connection error:", err);
  });
}

main().catch((err) => {
  console.error(`Application failed to start:${err}`);
});
