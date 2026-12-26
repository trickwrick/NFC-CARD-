const express = require("express");
const {
  getPublicProfile,
  getMyProfile,
  updateMyProfile,
} = require("../controllers/profileController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/me", protect, getMyProfile);
router.put("/me", protect, updateMyProfile);
router.get("/:handle", getPublicProfile);

module.exports = router;
