const express = require("express");
const {
  register,
  login,
  getMe,
  getAllUsers,
  toggleUserStatus,
} = require("../controllers/authController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);
router.get("/users", getAllUsers);
router.patch("/users/:id/toggle", toggleUserStatus);

module.exports = router;
