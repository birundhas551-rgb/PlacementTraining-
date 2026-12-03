
const authorizeRole = (...allowedRoles) => {
    return (req, res, next) => {
        try {
            // 1. Check authentication
            if (!req.user) {
                return res.status(401).json({
                    message: "Unauthorized. Please login first."
                });
            }

            // 2. Get logged-in user's role
            const userRole = req.user.role?.toLowerCase();

            console.log("User Role:", userRole);

            // 3. Convert allowed roles to lowercase
            const roles = allowedRoles.map(role =>
                role.toLowerCase()
            );

            console.log("Allowed Roles:", roles);

            // 4. Check role permission
            if (!roles.includes(userRole)) {
                return res.status(403).json({
                    message: "Access denied. Insufficient permissions."
                });
            }

            // 5. Allow access
            next();

        } catch (error) {
            console.error("Authorization Error:", error.message);

            return res.status(500).json({
                message: "Internal server error"
            });
        }
    };
};

export default authorizeRole;
