const express = require("express");

const router = express.Router();
const { createLinkLimiter } = require("../middleware/rateLimit.middleware");

const {
  createShortLink,
  redirectToOriginalUrl,
  getMyLinks,
  deleteLink,
  getLinkAnalytics,
  updateLinkExpiry,
} = require("../controllers/link.controller");

const authMiddleware = require("../middleware/auth.middleware");

// Create Short URL
router.post("/create", authMiddleware, createLinkLimiter, createShortLink);

// Get all links of logged-in user
router.get("/my-links", authMiddleware, getMyLinks);
router.patch("/:id/expiry", authMiddleware, updateLinkExpiry);
router.delete("/:id", authMiddleware, deleteLink);
router.get("/:id/analytics", authMiddleware, getLinkAnalytics);

// Redirect to original URL
// router.get("/:shortCode", redirectToOriginalUrl);

module.exports = router;
