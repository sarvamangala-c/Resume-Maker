import express from "express";
import { loginAndHome } from "../controller/pageController.js";
import { testEndpoint, testLogin } from "../controller/testController.js";
import { createTestUser, getAllUsers, checkDbStatus } from "../controller/dbTestController.js";

const router = express.Router();

// Test endpoint (no database required)
router.get("/test", testEndpoint);

// Test login endpoint (no database required)
router.post("/test-login", testLogin);

// Database test endpoints
router.get("/db-status", checkDbStatus);
router.post("/create-user", createTestUser);
router.get("/users", getAllUsers);

// Single endpoint: Login and get home page data (requires MongoDB)
router.post("/login-home", loginAndHome);

export default router;
