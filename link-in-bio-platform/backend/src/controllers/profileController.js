const Profile = require("../models/Profile");

exports.getPublicProfile = async (req, res) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      { handle: req.params.handle.toLowerCase() },
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    return res.json(profile);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.getMyProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id });
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    return res.json(profile);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

exports.updateMyProfile = async (req, res) => {
  try {
    const { displayName, bio, avatarUrl, theme, links } = req.body;
    const profile = await Profile.findOneAndUpdate(
      { user: req.user._id },
      { displayName, bio, avatarUrl, theme, links },
      { new: true, runValidators: true }
    );
    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    return res.json(profile);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
