
const express = require("express");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// SEARCH USERS
router.get("/search", authMiddleware, async (req, res) => {
    try {
        const query = (req.query.q || "").trim();

        if (query.length < 2) {
            return res.status(400).json({
                message: "Enter at least 2 characters to search"
            });
        }

        if (query.length > 30) {
            return res.status(400).json({
                message: "Search query is too long"
            });
        }

        // Escape special regular expression characters
        const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        const users = await User.find({
            _id: { $ne: req.userId },
            username: {
                $regex: safeQuery,
                $options: "i"
            }
        })
        .select("username profilePicture status isOnline lastSeen")
        .limit(20);

        res.status(200).json({
            message: "Users retrieved successfully",
            count: users.length,
            users
        });

    } catch (error) {
        console.error("User search error:", error.message);

        res.status(500).json({
            message: "Could not search users"
        });
    }
});

module.exports = router;
