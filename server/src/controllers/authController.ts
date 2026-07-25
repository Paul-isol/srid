import type { Request, Response } from "express";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// register
export async function registerUser(req: Request, res: Response) {
    try {
        const { name, email, phone, photo, password, role } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists",
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name, email, phone, photo, password: hashedPassword, role
        });

        // 1. generate the token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET!,
            {expiresIn: "7d"}
        );

        // 2. set token in http only
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            sameSite: "strict"
        });

        // 3. send success response
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user,
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: "Failed to register user",
            error: error.message,
        });
    }
}

export async function loginUser(req: Request, res: Response) {
    try {
        const { email, password, role } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password as string);

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid password",
            });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET!,
            {expiresIn: "7d"}
        );

        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            sameSite: "strict"
        });

        return res.status(200).json({
            success: true,
            message: "User logged in successfully",
            user,
        });
    } catch (error: any) {
        return res.status(500).json({
            success: false,
            message: "Failed to login user",
            error: error.message,
        });
    }
}

export async function getMe(req: Request, res: Response) {
  try {
    if (!req.user) {
      res.status(404).json({ message: "user not found" });
      return;
    }
    const user = await User.findById(req.user.id);

    if (!user) {
      res.status(404).json({ message: "user not found" });
      return;
    }
    res.status(200).json({ user });
  } catch (err) {
    res.status(500).json({ message: "failed to fetch user data" });
  }
}

export async function logout(req: Request, res: Response) {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: "strict"
    });
    res.status(200).json({ message: "successfully logged out" });
  } catch (err) {
    res.status(500).json({ message: "Failed to log out" });
  }
}
