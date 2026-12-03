
import express from "express";
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRole from "../middleware/authorizeRole.js";

const router = express.Router();

// PUBLIC ROUTE
router.get("/test", (req, res) => {
    res.status(200).json({
        message: "User API is working"
    });
});

// MEMBER ONLY ROUTE
router.get(
    "/member",
    authMiddleware,
    authorizeRole("user", "admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome! You are an authenticated member.",
            user: req.user
        });
    }
);

// ADMIN ONLY ROUTE
router.get(
    "/admin",
    authMiddleware,
    authorizeRole("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Admin! Access granted.",
            user: req.user
        });
    }
);

// GET ALL USERS - ADMIN ONLY
router.get(
    "/",
    authMiddleware,
    authorizeRole("admin"),
    async (req, res) => {
        try {
            const users = await User.find().select("-password");

            res.status(200).json({
                message: "Users fetched successfully",
                count: users.length,
                users
            });
        } catch (error) {
            res.status(500).json({
                message: "Error fetching users",
                error: error.message
            });
        }
    }
);

// GET SINGLE USER - ADMIN ONLY
router.get(
    "/:id",
    authMiddleware,
    authorizeRole("admin"),
    async (req, res) => {
        try {
            const user = await User.findById(req.params.id)
                .select("-password");

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            res.status(200).json({
                message: "User fetched successfully",
                user
            });
        } catch (error) {
            res.status(400).json({
                message: "Invalid user ID",
                error: error.message
            });
        }
    }
);

// UPDATE USER - ADMIN ONLY
router.put(
    "/:id",
    authMiddleware,
    authorizeRole("admin"),
    async (req, res) => {
        try {
            const { name, email } = req.body;

            const user = await User.findByIdAndUpdate(
                req.params.id,
                { name, email },
                {
                    new: true,
                    runValidators: true
                }
            ).select("-password");

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            res.status(200).json({
                message: "User updated successfully",
                user
            });
        } catch (error) {
            res.status(400).json({
                message: "Error updating user",
                error: error.message
            });
        }
    }
);

// DELETE USER - ADMIN ONLY
router.delete(
    "/:id",
    authMiddleware,
    authorizeRole("admin"),
    async (req, res) => {
        try {
            const user = await User.findByIdAndDelete(req.params.id);

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            res.status(200).json({
                message: "User deleted successfully"
            });
        } catch (error) {
            res.status(400).json({
                message: "Error deleting user",
                error: error.message
            });
        }
    }
);

export default router;
