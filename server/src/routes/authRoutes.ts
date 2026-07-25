import { Router } from "express";
import { getMe, loginUser, logout, registerUser } from "../controllers/authController.js";
import { authProtect } from "../middlewares/authProtect.js";

const authRouter = Router();

authRouter.post("/register", registerUser);
authRouter.post("/login", loginUser);
authRouter.get("/me", authProtect, getMe);
authRouter.post("/logout", logout);

export default authRouter;
