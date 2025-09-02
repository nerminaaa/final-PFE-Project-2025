const express = require("express");
const router = express.Router();
const prisma = require("../prisma");
const { authenticate } = require("../middleware/auth.middleware");

// Protected route - requires authentication
router.get("/me", authenticate, async (req, res) => {
  try {
    // req.user is already attached by the authenticate middleware
    res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
