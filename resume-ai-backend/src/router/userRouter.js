import express from "express";
import { register, login, logout, getUser } from "../controller/userController.js";
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();

// POST /api/v1/user/register
router.post("/register", register);

// POST /api/v1/user/login
router.post("/login", login);

// GET /api/v1/user/logout
router.get("/logout", isAuthenticated, logout);

// GET /api/v1/user/me
router.get("/me", isAuthenticated, getUser);

export default router;
