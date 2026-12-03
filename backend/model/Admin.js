import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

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

}, { timestamps: true });

const Admin = mongoose.model("Admin", adminSchema);

export default Admin;