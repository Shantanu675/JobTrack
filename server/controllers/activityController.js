const Activity = require("../models/Activity");

// @desc    Get activity timeline for logged-in user
// @route   GET /api/activities
const getActivities = async (req, res) => {
  try {
    const activities = await Activity.find({
      user: req.user._id,
    })
      .sort({ createdAt: -1 })
      .limit(50)
      .populate("application", "company position status");

    res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (error) {
    console.error("Get activities error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch activity timeline",
    });
  }
};

module.exports = { getActivities };