import { Router } from "express";
import { registerUser, loginUser, logoutUser } from "../controller/auth.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const authRouter = Router();

authRouter.post('/register',registerUser);
authRouter.post('/login', loginUser);
authRouter.post('/logout', authMiddleware, logoutUser);

export default authRouter;
