
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

try {
    await mongoose.connect(process.env.MONGO_URL);

    const hashedPassword = await bcrypt.hash("Test@12345", 12);

    const result = await User.updateOne(
        { email: "bcrypttest@example.com" },
        { $set: { password: hashedPassword } }
    );

    console.log("Password reset:", result.modifiedCount);

    if (result.matchedCount === 0) {
        console.log("User not found!");
    } else {
        console.log("New password: Test@12345");
    }

} catch (error) {
    console.error("Error:", error.message);
} finally {
    await mongoose.disconnect();
}
