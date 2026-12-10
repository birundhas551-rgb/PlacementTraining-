
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        maxlength: 100
    },

    // Authentication password
    password: {
        type: String,
        required: true,
        minlength: 6
    },

    // Optional fields for registration
    phone: {
        type: String,
        trim: true
    },

    age: {
        type: Number,
        min: 18,
        max: 100
    },

    isValidUser: {
        type: Boolean,
        default: true
    },

    role: {
        type: String,
        enum: ["User", "Admin"],
        default: "User"
    },

    // Cloudinary file details
    fileUrl: {
        type: String,
        default: null
    },

    filePublicId: {
        type: String,
        default: null
    },

    fileName: {
        type: String,
        default: null
    },

    fileMimeType: {
        type: String,
        default: null
    }

}, {
    timestamps: true
});

const User = mongoose.model("User", userSchema);

export default User;
