
import express from "express";
import mongoose from "mongoose";
import helmet from "helmet";
import cors from "cors";

import adminRoutes from "./routes/adminRoute.js";
import userRoutes from "./routes/userRoute.js";
import authRoutes from "./routes/authRoute.js";
import taskRoute from "./routes/task.js";

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
    origin: "http://localhost:5173"
}));

// Body parser
app.use(express.json());

// Sanitize MongoDB queries
mongoose.set("sanitizeFilter", true);

// Homepage route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Backend is running successfully!",
        database: "MongoDB Atlas Connected"
    });
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Admin routes
app.use("/api/admins", adminRoutes);

// User Management routes
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoute);

// Export Express app for Supertest
export default app;
