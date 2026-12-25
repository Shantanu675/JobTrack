const Application = require("../models/Application");

const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get application counts grouped by status
    const statusStats = await Application.aggregate([
      {
        $match: {
          user: userId,
        },
      },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ]);

    // Convert aggregation results into an easy-to-use object
    const statusCounts = {
      Applied: 0,
      "Online Assessment": 0,
      Interview: 0,
      Offer: 0,
      Rejected: 0,
    };

    statusStats.forEach((item) => {
      statusCounts[item._id] = item.count;
    });

    const totalApplications = Object.values(statusCounts).reduce(
      (total, count) => total + count,
      0
    );

    const interviews = statusCounts.Interview;
    const offers = statusCounts.Offer;
    const rejections = statusCounts.Rejected;

    const conversionRate =
      totalApplications > 0
        ? Number(((offers / totalApplications) * 100).toFixed(2))
        : 0;

    // Weekly application activity for the last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const weeklyActivity = await Application.aggregate([
      {
        $match: {
          user: userId,
          applicationDate: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$applicationDate",
            },
          },
          applications: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    // Recent applications
    const recentApplications = await Application.find({
      user: userId,
    })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("company position status applicationDate priority");

    res.status(200).json({
      success: true,
      stats: {
        totalApplications,
        applied: statusCounts.Applied,
        onlineAssessments: statusCounts["Online Assessment"],
        interviews,
        offers,
        rejections,
        conversionRate,
      },
      weeklyActivity,
      recentApplications,
    });
  } catch (error) {
    console.error("Dashboard stats error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics",
    });
  }
};

module.exports = { getDashboardStats };