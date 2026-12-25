
const mongoose = require("mongoose");
const { z } = require("zod");
const Application = require("../models/Application");
const Activity = require("../models/Activity");

const applicationSchema = z.object({
  company: z.string().trim().min(1, "Company is required").max(100),
  position: z.string().trim().min(1, "Position is required").max(100),
  location: z.string().trim().max(100).optional().nullable(),
  jobType: z.enum([
    "Full-time",
    "Internship",
    "Part-time",
    "Contract",
  ]).optional(),
  status: z.enum([
    "Applied",
    "Online Assessment",
    "Interview",
    "Offer",
    "Rejected",
  ]).optional(),
  applicationDate: z.coerce.date().optional().nullable(),
  interviewDate: z.coerce.date().optional().nullable(),
  jobUrl: z.string().trim().optional().nullable(),
  salary: z.string().trim().optional().nullable(),
  notes: z.string().trim().max(2000).optional().nullable(),
  priority: z.enum(["Low", "Medium", "High"]).optional(),
  nextFollowUp: z.coerce.date().optional().nullable(),
}).strict();

const logActivity = async (data) => {
  try {
    await Activity.create(data);
  } catch (error) {
    console.error("Activity logging failed:", error.message);
  }
};

const validateApplication = (data, partial = false) => {
  const schema = partial
    ? applicationSchema.partial()
    : applicationSchema;

  return schema.safeParse(data);
};

const getApplications = async (req, res) => {
  try {
    const {
      search,
      status,
      jobType,
      priority,
      sort = "newest",
    } = req.query;

    const filter = {
      user: req.user._id,
    };

    if (search?.trim()) {
      const escapedSearch = search.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { company: { $regex: escapedSearch, $options: "i" } },
        { position: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    if (status) filter.status = status;
    if (jobType) filter.jobType = jobType;
    if (priority) filter.priority = priority;

    const sortOptions = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      recentlyUpdated: { updatedAt: -1 },
    };

    const applications = await Application.find(filter)
      .sort(sortOptions[sort] || sortOptions.newest);

    res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    console.error("Get applications error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch applications",
    });
  }
};

const createApplication = async (req, res) => {
  try {
    const validation = validateApplication(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid application data",
        errors: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    const application = await Application.create({
      ...validation.data,
      user: req.user._id,
    });

    await logActivity({
      user: req.user._id,
      application: application._id,
      type: "APPLICATION_CREATED",
      description: `Added ${application.position} at ${application.company}`,
      metadata: {
        company: application.company,
        position: application.position,
        status: application.status,
      },
    });

    res.status(201).json({
      success: true,
      message: "Application created successfully",
      application,
    });
  } catch (error) {
    console.error("Create application error:", error.message);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to create application",
    });
  }
};

const updateApplication = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
    }

    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    const validation = validateApplication(req.body, true);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid application data",
        errors: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    if (Object.keys(validation.data).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one field to update",
      });
    }

    const oldStatus = application.status;

    Object.assign(application, validation.data);

    await application.save();

    if (oldStatus !== application.status) {
      await logActivity({
        user: req.user._id,
        application: application._id,
        type: "STATUS_CHANGED",
        description: `${application.company} status changed from ${oldStatus} to ${application.status}`,
        metadata: {
          oldStatus,
          newStatus: application.status,
        },
      });
    } else {
      await logActivity({
        user: req.user._id,
        application: application._id,
        type: "APPLICATION_UPDATED",
        description: `Updated ${application.position} at ${application.company}`,
      });
    }

    res.status(200).json({
      success: true,
      message: "Application updated successfully",
      application,
    });
  } catch (error) {
    console.error("Update application error:", error.message);

    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to update application",
    });
  }
};

const deleteApplication = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID",
      });
    }

    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    await logActivity({
      user: req.user._id,
      application: application._id,
      type: "APPLICATION_DELETED",
      description: `Deleted ${application.position} at ${application.company}`,
    });

    await application.deleteOne();

    res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    console.error("Delete application error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to delete application",
    });
  }
};

module.exports = {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
};
