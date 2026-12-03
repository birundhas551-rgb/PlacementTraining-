
import express from "express";
import mongoose from "mongoose";
import Admin from "../model/Admin.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";
import { uploadSingleFile } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Validate Admin MongoDB ID
function validateAdminId(req, res, next) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid admin ID"
        });
    }
    next();
}

// POST - Create Admin
router.post("/", async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        const admin = await Admin.create({
            name,
            email,
            password
        });

        res.status(201).json({
            message: "Admin created successfully",
            admin: {
                _id: admin._id,
                name: admin.name,
                email: admin.email
            }
        });
    } catch (error) {
        next(error);
    }
});

// GET - Get All Admins
router.get("/", async (req, res, next) => {
    try {
        const admins = await Admin.find().select("-password");

        res.status(200).json(admins);
    } catch (error) {
        next(error);
    }
});

// GET - Get Admin By ID
router.get("/:id", validateAdminId, async (req, res, next) => {
    try {
        const admin = await Admin.findById(req.params.id)
            .select("-password");

        if (!admin) {
            return res.status(404).json({
                message: "Admin not found"
            });
        }

        res.status(200).json(admin);
    } catch (error) {
        next(error);
    }
});

// PUT - Update Admin
router.put("/:id", validateAdminId, async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        const updates = {};

        if (name !== undefined) updates.name = name;
        if (email !== undefined) updates.email = email;
        if (password !== undefined) updates.password = password;

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No fields provided for update"
            });
        }

        const admin = await Admin.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!admin) {
            return res.status(404).json({
                message: "Admin not found"
            });
        }

        res.status(200).json({
            message: "Admin updated successfully",
            admin
        });
    } catch (error) {
        next(error);
    }
});

// DELETE - Delete Admin
router.delete("/:id", validateAdminId, async (req, res, next) => {
    try {
        const admin = await Admin.findByIdAndDelete(req.params.id);

        if (!admin) {
            return res.status(404).json({
                message: "Admin not found"
            });
        }

        res.status(200).json({
            message: "Admin deleted successfully"
        });
    } catch (error) {
        next(error);
    }
});

// POST - Upload File For Admin
router.post(
    "/:id/upload",
    validateAdminId,
    uploadSingleFile,
    async (req, res, next) => {
        try {
            // Find Admin
            const admin = await Admin.findById(req.params.id);

            if (!admin) {
                return res.status(404).json({
                    message: "Admin not found"
                });
            }

            // Check uploaded file
            if (!req.file) {
                return res.status(400).json({
                    message: "Please select a file"
                });
            }

            // Identify file type
            const resourceType =
                req.file.mimetype.startsWith("image/") ||
                req.file.mimetype === "application/pdf"
                    ? "image"
                    : "raw";

            // Upload to Cloudinary
            const result = await new Promise((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        folder: "mern-app/admins",
                        resource_type: resourceType
                    },
                    (error, result) => {
                        if (error) reject(error);
                        else resolve(result);
                    }
                );

                streamifier
                    .createReadStream(req.file.buffer)
                    .pipe(uploadStream);
            });

            // Save file information in MongoDB
            admin.fileUrl = result.secure_url;
            admin.filePublicId = result.public_id;
            admin.fileName = req.file.originalname;
            admin.fileMimeType = req.file.mimetype;

            await admin.save();

            // Success response
            res.status(200).json({
                message: "File uploaded successfully",
                fileUrl: result.secure_url,
                publicId: result.public_id,
                admin: {
                    _id: admin._id,
                    name: admin.name,
                    email: admin.email,
                    fileUrl: admin.fileUrl,
                    fileName: admin.fileName,
                    fileMimeType: admin.fileMimeType
                }
            });

        } catch (error) {
            next(error);
        }
    }
);

export default router;
