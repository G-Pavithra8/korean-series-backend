const express = require("express");
const router = express.Router();

// ✅ correct imports
const watchlistController = require("../controllers/watchlistController");
const protect = require("../middleware/authMiddleware"); // ✅ FIXED

// ✅ routes
router.post("/", protect, watchlistController.addToWatchlist);
router.get("/", protect, watchlistController.getWatchlist);
router.delete("/:id", protect, watchlistController.removeFromWatchlist);

module.exports = router;