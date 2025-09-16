import express from "express";
import { login, logOut, signup } from "../controllers/authController";

const authRouter = express.Router();

authRouter.post("/Signup", signup)
authRouter.post("/Login", login)
authRouter.get("/Logout", logOut)

export default authRouter;

