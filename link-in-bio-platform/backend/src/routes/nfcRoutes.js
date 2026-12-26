const express = require("express");
const {
  linkNfcCard,
  getMyNfcCards,
  tapNfcCard,
} = require("../controllers/nfcController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/link", protect, linkNfcCard);
router.get("/my-cards", protect, getMyNfcCards);
router.get("/tap/:cardUid", tapNfcCard);

module.exports = router;
