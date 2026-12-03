

// import express from "express";
// import mongoose from "mongoose";
// import helmet from "helmet";
// import cors from "cors";
// import dotenv from "dotenv";

// // Import authentication routes
// import authRoutes from "./routes/authroutes.js";

// dotenv.config();

// const PORT = process.env.PORT || 5001;

// const app = express();


// // MIDDLEWARE


// app.use(helmet());

// app.use(cors({
//     origin: "http://localhost:5173"
// }));

// app.use(express.json());

// // HOMEPAGE ROUTE


// app.get("/", (req, res) => {
//     res.status(200).json({
//         message: "Bcrypt Backend is running successfully!",
//         database: "MongoDB Atlas Connected"
//     });
// });

// // AUTHENTICATION ROUTES

// app.use("/api/auth", authRoutes);


// // MONGODB CONFIGURATION

// mongoose.set("sanitizeFilter", true);

// // START SERVER

// const startServer = async () => {
//     try {
//         await mongoose.connect(process.env.MONGO_URL, {
//         dbName: "adminDB"
// });

//         console.log("MongoDB Atlas Connected");

//         app.listen(PORT, () => {
//             console.log(`Server running on http://localhost:${PORT}`);
//         });

//     } catch (error) {
//         console.error("MongoDB connection failed:", error);
//         process.exit(1);
//     }
// };

// startServer();



import express from "express";
import mongoose from "mongoose";
import helmet from "helmet";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/authroutes.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const PORT = process.env.PORT || 5001;

const app = express();

// MIDDLEWARE
app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// HOMEPAGE
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Bcrypt Backend is running successfully!",
        database: "MongoDB Atlas Connected"
    });
});

// AUTHENTICATION ROUTES
app.use("/api/auth", authRoutes);

// USER ROUTES
app.use("/api/users", userRoutes);

// MONGODB CONFIGURATION
mongoose.set("sanitizeFilter", true);

// START SERVER
const startServer = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL, {
            dbName: "adminDB"
        });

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
