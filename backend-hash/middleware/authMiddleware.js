
import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        console.log("Authorization Header:", authHeader ? "Received" : "Missing");

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. No token provided"
            });
        }

        const token = authHeader.substring(7).trim();

        if (!token) {
            return res.status(401).json({
                message: "Token is empty"
            });
        }

        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET is missing from .env");
            return res.status(500).json({
                message: "JWT configuration error"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        console.log("JWT verified successfully");
        console.log("User ID:", decoded.id);
        console.log("User Role:", decoded.role);

        req.user = decoded;

        next();

    } catch (error) {
        console.error("JWT verification error:", error.name, error.message);

        return res.status(401).json({
            message: error.name === "TokenExpiredError"
                ? "Token expired. Please login again."
                : "Invalid token. Please login again."
        });
    }
};

export default authMiddleware;
