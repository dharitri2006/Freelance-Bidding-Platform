const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  placeBid,
  getProjectBids,
  updateBidStatus,
} = require("../controllers/bidController");

// Place a bid (Freelancer only)
router.post("/:projectId", protect, placeBid);

// Get all bids for a project (Client only)
router.get("/:projectId", protect, getProjectBids);

// Accept or reject a bid (Client only)
router.patch("/:bidId", protect, updateBidStatus);

module.exports = router;