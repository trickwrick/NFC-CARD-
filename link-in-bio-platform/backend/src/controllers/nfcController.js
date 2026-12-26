const NfcCard = require("../models/NfcCard");
const Profile = require("../models/Profile");

exports.linkNfcCard = async (req, res) => {
  try {
    const { cardUid, label, productType } = req.body;
    if (!cardUid) {
      return res.status(400).json({ message: "cardUid is required" });
    }

    const profile = await Profile.findOne({ user: req.user._id });
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    const card = await NfcCard.create({
      cardUid,
      label,
      productType,
      owner: req.user._id,
      profile: profile._id,
    });

    return res.status(201).json(card);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getMyNfcCards = async (req, res) => {
  try {
    const cards = await NfcCard.find({ owner: req.user._id }).populate(
      "profile",
      "handle displayName"
    );
    return res.json(cards);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.tapNfcCard = async (req, res) => {
  try {
    const card = await NfcCard.findOneAndUpdate(
      { cardUid: req.params.cardUid, isActive: true },
      { $inc: { taps: 1 } },
      { new: true }
    ).populate("profile");

    if (!card) {
      return res.status(404).json({ message: "NFC card not found or inactive" });
    }

    return res.json({
      cardUid: card.cardUid,
      taps: card.taps,
      profile: card.profile,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
