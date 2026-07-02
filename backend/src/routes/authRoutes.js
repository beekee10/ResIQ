import { Router } from "express";
import { registerUser, loginUser, logoutUser, getProfile } from "../controller/auth.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const authRouter = Router();

authRouter.post('/register',registerUser);
authRouter.post('/login', loginUser);
authRouter.get('/logout', authMiddleware, logoutUser);
authRouter.post('/profile',authMiddleware,getProfile)

export default authRouter;
