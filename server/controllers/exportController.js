const Application = require("../models/Application");

const escapeCSV = (value) => {
  if (value === null || value === undefined) {
    return '""';
  }

  const safeValue = String(value).replace(/"/g, '""');
  return `"${safeValue}"`;
};

const exportApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    const headers = [
      "Company",
      "Position",
      "Location",
      "Job Type",
      "Status",
      "Priority",
      "Application Date",
      "Next Follow-up",
      "Job URL",
      "Salary",
      "Notes",
    ];

    const rows = applications.map((application) => [
      application.company,
      application.position,
      application.location,
      application.jobType,
      application.status,
      application.priority,
      application.applicationDate
        ? application.applicationDate.toISOString().split("T")[0]
        : "",
      application.nextFollowUp
        ? application.nextFollowUp.toISOString().split("T")[0]
        : "",
      application.jobUrl,
      application.salary,
      application.notes,
    ]);

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      'attachment; filename="jobtrack-applications.csv"'
    );

    res.status(200).send("\uFEFF" + csvContent);
  } catch (error) {
    console.error("CSV export error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to export applications",
    });
  }
};

module.exports = { exportApplications };