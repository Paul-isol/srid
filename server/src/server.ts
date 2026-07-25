import "dotenv/config";
import express, { type Response, type Request } from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import cookieParser from "cookie-parser";

async function main() {
  const app = express();

  app.use(cors({
    origin: "localhost:5173",
  }));
  app.use(express.json());
  app.use(cookieParser());

  await connectDB();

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
}

main().catch((err) => {
  console.error(`Application failed to start:${err}`);
  process.exit(1);
});
