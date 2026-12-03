// import express from "express";
// import mongoose from "mongoose";
// import User from "../model/User.js";

// const router = express.Router();

// // Validate MongoDB ID
// function validateUserId(req, res, next) {
//     if (!mongoose.isValidObjectId(req.params.id)) {
//         return res.status(400).json({
//             message: "Invalid user ID"
//         });
//     }
//     next();
// }

// // POST - Create User:
// router.post("/", async (req, res, next) => {
//     try {
//         const { name, email, password, age, phone } = req.body;

//         console.log("Received user data:", req.body);

//         const user = await User.create({
//             name,
//             email,
//             password,
//             age,
//             phone
//         });

//         res.status(201).json({
//             message: "User created successfully",
//             user: {
//                 _id: user._id,
//                 name: user.name,
//                 email: user.email,
//                 age: user.age,
//                 phone: user.phone
//             }
//         });
//     } catch (error) {
//         if (error.code === 11000) {
//             return res.status(409).json({
//                 message: "Email already exists"
//             });
//         }
//         next(error);
//     }
// });

// // GET - Get All Users:
// router.get("/", async (req, res, next) => {
//     try {
//         const users = await User.find().select("-password");
//         res.status(200).json(users)
//     } catch (error) {
//         next(error);
//     }
// });

// // GET - Get User By ID
// router.get("/:id", validateUserId, async (req, res, next) => {
//     try {
//         const user = await User.findById(req.params.id).select("-password");

//         if (!user) {
//             return res.status(404).json({
//                 message: "User not found"
//             });
//         }

//         res.status(200).json(user);

//     } catch (error) {
//         next(error);
//     }
// });

// // PUT - Update User
// router.put("/:id", validateUserId, async (req, res, next) => {
//     try {
//         const { name, email, password } = req.body;

//         const updates = {};

//         if (name !== undefined) updates.name = name;
//         if (email !== undefined) updates.email = email;
//         if (password !== undefined) updates.password = password;

//         if (Object.keys(updates).length === 0) {
//             return res.status(400).json({
//                 message: "No fields provided for update"
//             });
//         }

//         const user = await User.findByIdAndUpdate(
//             req.params.id,
//             updates,
//             {
//                 new: true,
//                 runValidators: true
//             }
//         ).select("-password");

//         if (!user) {
//             return res.status(404).json({
//                 message: "User not found"
//             });
//         }

//         res.status(200).json({
//             message: "User updated successfully",
//             user
//         });

//     } catch (error) {
//         if (error.code === 11000) {
//             return res.status(409).json({
//                 message: "Email already exists"
//             });
//         }
//         next(error);
//     }
// });

// // DELETE - Delete User
// router.delete("/:id", validateUserId, async (req, res, next) => {
//     try {
//         const user = await User.findByIdAndDelete(req.params.id);

//         if (!user) {
//             return res.status(404).json({
//                 message: "User not found"
//             });
//         }

//         res.status(200).json({
//             message: "User deleted successfully"
//         });

//     } catch (error) {
//         next(error);
//     }
// });

// export default router;

import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import streamifier from "streamifier";
import { v2 as cloudinary } from "cloudinary";
import User from "../model/User.js";

const router = express.Router();

// Configure Cloudinary using backend .env values
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});

// Validate MongoDB user ID
const validateUserId = (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({
            message: "Invalid user ID"
        });
    }
    next();
};

// Configure Multer to store uploaded files in memory
const uploadSingleFile = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 10 * 1024 * 1024 // 10 MB
    }
}).single("file");

// ========================================
// POST - ADD NEW USER
// ========================================
router.post("/", async (req, res, next) => {
    try {
        const { name, email, phone, age } = req.body;

        if (!name || !email || !phone || age === undefined) {
            return res.status(400).json({
                message: "Name, email, phone and age are required"
            });
        }

        const newUser = await User.create({
            name,
            email,
            phone,
            age
        });

        res.status(201).json({
            message: "User added successfully",
            user: newUser
        });
    } catch (error) {
        next(error);
    }
});

// ========================================
// GET - VIEW ALL USERS
// ========================================
router.get("/", async (req, res, next) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });

        res.status(200).json({
            message: "Users fetched successfully",
            users
        });
    } catch (error) {
        next(error);
    }
});

// ========================================
// GET - VIEW ONE USER
// ========================================
router.get("/:id", validateUserId, async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id);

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
        next(error);
    }
});

// ========================================
// PUT - UPDATE USER
// ========================================
router.put("/:id", validateUserId, async (req, res, next) => {
    try {
        const allowedFields = [
            "name",
            "email",
            "phone",
            "age",
            "isValidUser",
            "role"
        ];

        const updateData = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated successfully",
            user: updatedUser
        });
    } catch (error) {
        next(error);
    }
});

// ========================================
// DELETE - REMOVE USER
// ========================================
router.delete("/:id", validateUserId, async (req, res, next) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully",
            user: deletedUser
        });
    } catch (error) {
        next(error);
    }
});

// ========================================
// POST - UPLOAD FILE FOR A USER
// ========================================
router.post(
    "/:id/upload",
    validateUserId,

(req, res, next) => {
    console.log("Upload request received");
    console.log("Content-Type:", req.headers["content-type"]);

    uploadSingleFile(req, res, (error) => {
        if (error) {
            console.log("Multer error:", error.message);

            return res.status(400).json({
                message: error.message || "File upload failed"
            });
        }

        console.log("Uploaded file:", req.file);
        next();
    });
},
    async (req, res, next) => {
        try {
            // Check Cloudinary configuration
            if (
                !process.env.CLOUDINARY_CLOUD_NAME ||
                !process.env.CLOUDINARY_API_KEY ||
                !process.env.CLOUDINARY_API_SECRET
            ) {
                return res.status(500).json({
                    message: "Cloudinary configuration is missing"
                });
            }

            // Find user
            const user = await User.findById(req.params.id);

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            // Check uploaded file
            if (!req.file) {
                return res.status(400).json({
                    message: "Please select a file"
                });
            }

            // Choose Cloudinary resource type
            const resourceType =
                req.file.mimetype.startsWith("image/") ||
                req.file.mimetype === "application/pdf"
                    ? "image"
                    : "raw";

            // Upload file to Cloudinary
            const result = await new Promise((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        folder: "mern-app/users",
                        resource_type: resourceType
                    },
                    (error, result) => {
                        if (error) {
                            reject(error);
                        } else {
                            resolve(result);
                        }
                    }
                );

                streamifier
                    .createReadStream(req.file.buffer)
                    .pipe(uploadStream);
            });

            // Save file details in MongoDB
            user.fileUrl = result.secure_url;
            user.filePublicId = result.public_id;
            user.fileName = req.file.originalname;
            user.fileMimeType = req.file.mimetype;

            await user.save();

            res.status(200).json({
                message: "File uploaded successfully",
                fileUrl: result.secure_url,
                publicId: result.public_id,
                user
            });
        } catch (error) {
            next(error);
        }
    }
);

export default router;
