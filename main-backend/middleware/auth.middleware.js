const jwt = require("jsonwebtoken");
const prisma = require("../prisma");

/**
 * Authentication middleware that validates JWT tokens
 * Attaches the user to the request object if authentication is successful
 */
const authenticate = async (req, res, next) => {
  try {
    // Get the token from the Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        error: "Authentication failed",
        message: "No token provided or invalid format",
      });
    }

    // Extract the token from "Bearer <token>"
    const token = authHeader.split(" ")[1];

    // Verify the token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "your-secret-key"
    );

    // Find the user
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true, // Include role for authorization checks
        createdAt: true,
        updatedAt: true,
      },
    });

    // If user not found, return 401
    // This handles cases where the user has been deleted or does not exist
    // after the token was issued
    if (!user) {
      return res.status(401).json({
        error: "Authentication failed",
        message: "User no longer exists",
      });
    }

    // Attach the user object to the request
    req.user = user;

    // Continue to the next middleware or route handler
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        error: "Authentication failed",
        message: "Invalid token",
      });
    } else if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        error: "Authentication failed",
        message: "Token expired",
      });
    }

    console.error("Auth middleware error:", error);
    return res.status(500).json({
      error: "Internal server error",
      message: "An error occurred while authenticating",
    });
  }
};

/**
 * Authorization middleware to check if the user has admin role
 * Must be used after the authenticate middleware
 */
const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== "ADMIN") {
    return res.status(403).json({
      error: "Authorization failed",
      message: "Admin privileges required",
    });
  }

  next();
};

module.exports = {
  authenticate,
  requireAdmin,
};
