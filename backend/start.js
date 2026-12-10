
// import dotenv from "dotenv";

// dotenv.config();

// await import("./server.js");

import mongoose from "mongoose";
import app from "./server.js";

const PORT = process.env.PORT || 5001;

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
