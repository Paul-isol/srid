import type { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken';
import type { TokenPayload } from "../types/index.js";

const JWT_SECRET = process.env.JWT_SECRET as string;

export async function authProtect(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const token = req.cookies?.token;
    if (!token) {
      res.status(401).json({ message: "Not Authorized" });
      return;
    }
    const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;

    req.user = {
      id: decoded.id,
      role: decoded.role,
    }
    next();

  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      res.status(401).json({ message: "Session Expired. Please login again" });
      return;
    }
    if (err instanceof jwt.JsonWebTokenError) {
      res.status(401).json({ message: "Invalid token" });
      return;
    }
    res.status(500).json({ message: "Internal server error" });
  }

}
