const mongoose = require("mongoose");

const nfcCardSchema = new mongoose.Schema(
  {
    cardUid: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    label: {
      type: String,
      default: "My Linkly NFC Card",
      trim: true,
    },
    productType: {
      type: String,
      enum: ["nfc-card", "smart-tag", "custom-branded"],
      default: "nfc-card",
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    profile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Profile",
      required: true,
    },
    taps: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("NfcCard", nfcCardSchema);
