
import express from "express";
import mongoose from "mongoose";
import helmet from "helmet";
import cors from "cors";


import adminRoutes from "./routes/adminRoute.js";
import userRoutes from "./routes/userRoute.js";
const PORT = process.env.PORT || 5001;
const app = express();

app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Homepage route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Backend is running successfully!",
        database: "MongoDB Atlas Connected"
    });
});

// Admin routes
app.use("/api/admins", adminRoutes);
app.use("/api/users", userRoutes);

mongoose.set("sanitizeFilter", true);

const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB Atlas Connected");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1);
    }
};

startServer();


//mongodb+srv://birundhas551_db_user:<db_password>@cluster0.i7pmi8w.mongodb.net/
