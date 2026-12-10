
import express from "express";
import bcrypt from "bcryptjs";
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

// CREATE USER - ADMIN ONLY
router.post(
    "/",
    authMiddleware,
    authorizeRole("admin"),
    async (req, res) => {
        try {
            const { name, email, password } = req.body;

            if (!name || !email || !password) {
                return res.status(400).json({
                    message: "Name, email and password are required"
                });
            }

            if (typeof name !== "string" ||
                typeof email !== "string" ||
                typeof password !== "string") {
                return res.status(400).json({
                    message: "Invalid input format"
                });
            }

            if (name.trim().length < 3) {
                return res.status(400).json({
                    message: "Name must contain at least 3 characters"
                });
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailRegex.test(email.trim())) {
                return res.status(400).json({
                    message: "Please enter a valid email"
                });
            }

            if (password.length < 6) {
                return res.status(400).json({
                    message: "Password must contain at least 6 characters"
                });
            }

            const normalizedEmail = email.toLowerCase().trim();

            const existingUser = await User.findOne({
                email: normalizedEmail
            });

            if (existingUser) {
                return res.status(409).json({
                    message: "Email already exists"
                });
            }

            const hashedPassword = await bcrypt.hash(password, 12);

            const user = await User.create({
                name: name.trim(),
                email: normalizedEmail,
                password: hashedPassword,
                role: "user"
            });

            return res.status(201).json({
                message: "User created successfully",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });

        } catch (error) {
            console.error("Create user error:", error);

            if (error.code === 11000) {
                return res.status(409).json({
                    message: "Email already exists"
                });
            }

            return res.status(500).json({
                message: "Error creating user"
            });
        }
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

            if (
                (name !== undefined && typeof name !== "string") ||
                (email !== undefined && typeof email !== "string")
            ) {
                return res.status(400).json({
                    message: "Invalid input format"
                });
            }

            const updates = {};

            if (name !== undefined) {
                if (name.trim().length < 3) {
                    return res.status(400).json({
                        message: "Name must contain at least 3 characters"
                    });
                }
                updates.name = name.trim();
            }

            if (email !== undefined) {
                const normalizedEmail = email.toLowerCase().trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!emailRegex.test(normalizedEmail)) {
                    return res.status(400).json({
                        message: "Please enter a valid email"
                    });
                }

                updates.email = normalizedEmail;
            }

            const user = await User.findByIdAndUpdate(
                req.params.id,
                updates,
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
            if (error.code === 11000) {
                return res.status(409).json({
                    message: "Email already exists"
                });
            }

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
