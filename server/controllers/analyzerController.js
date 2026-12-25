const { z } = require("zod");
const { analyzeJobDescription } = require("../utils/jobAnalyzer");

const analyzerSchema = z.object({
  jobDescription: z.string().trim().min(50, "Job description must contain at least 50 characters"),
  userSkills: z.array(z.string().trim().min(1)).default([]),
});

const analyzeJob = async (req, res) => {
  try {
    const validation = analyzerSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid analyzer input",
        errors: validation.error.issues.map((issue) => issue.message),
      });
    }

    const { jobDescription, userSkills } = validation.data;

    const analysis = analyzeJobDescription(jobDescription, userSkills);

    res.status(200).json({
      success: true,
      analysis,
    });
  } catch (error) {
    console.error("Job analyzer error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to analyze job description",
    });
  }
};

module.exports = { analyzeJob };