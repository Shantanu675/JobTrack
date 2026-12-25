
const Application = require("../models/Application");

const getReminders = async (req, res) => {
  try {
    const now = new Date();

    // Start of today (includes interviews scheduled today).
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Applications not updated in the last 7 days.
    const staleDate = new Date();
    staleDate.setDate(staleDate.getDate() - 7);

    const activeStatuses = { $nin: ["Offer", "Rejected"] };

    const staleApplications = await Application.find({
      user: req.user._id,
      updatedAt: { $lt: staleDate },
      status: activeStatuses,
    }).sort({ priority: -1, updatedAt: 1 });

    // Applications with overdue or upcoming follow-ups.
    const followUpApplications = await Application.find({
      user: req.user._id,
      nextFollowUp: { $ne: null },
      status: activeStatuses,
    }).sort({ nextFollowUp: 1 });

    // Applications with interviews scheduled today or in the future.
    const interviewApplications = await Application.find({
      user: req.user._id,
      interviewDate: { $gte: today },
      status: "Interview",
    }).sort({ interviewDate: 1 });

    const reminders = [
      ...interviewApplications.map((application) => ({
        type: "interview",
        application,
        interviewDate: application.interviewDate,
      })),

      ...followUpApplications.map((application) => ({
        type: "follow-up",
        application,
        overdue: application.nextFollowUp < now,
      })),

      ...staleApplications.map((application) => ({
        type: "stale",
        application,
        daysSinceUpdate: Math.floor(
          (now - application.updatedAt) / (1000 * 60 * 60 * 24)
        ),
      })),
    ];

    res.status(200).json({
      success: true,
      count: reminders.length,
      reminders,
    });
  } catch (error) {
    console.error("Reminder error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch reminders",
    });
  }
};

module.exports = { getReminders };
