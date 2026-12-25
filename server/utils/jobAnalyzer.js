const skillKeywords = [
  "Java",
  "Python",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "Spring Boot",
  "REST API",
  "Microservices",
  "Docker",
  "Kubernetes",
  "AWS",
  "Azure",
  "Git",
  "GitHub",
  "HTML",
  "CSS",
  "Tailwind CSS",
  "Redux",
  "Redis",
  "Kafka",
  "JWT",
  "SQL",
  "NoSQL",
  "Data Structures",
  "Algorithms",
  "OOP",
  "Operating Systems",
  "Computer Networks",
  "DBMS",
  "Machine Learning",
  "Deep Learning",
  "Artificial Intelligence",
  "TensorFlow",
  "PyTorch",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "CI/CD",
  "Jenkins",
  "Linux",
  "Agile",
  "Unit Testing",
  "Jest",
  "JUnit",
  "Postman",
];

const analyzeJobDescription = (jobDescription, userSkills = []) => {
  if (!jobDescription || typeof jobDescription !== "string") {
    throw new Error("A valid job description is required");
  }

  const normalizedDescription = jobDescription.toLowerCase();

  // Extract recognized skills from job description
  const extractedKeywords = skillKeywords.filter((skill) => {
    const escapedSkill = skill.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const regex = new RegExp(
      `(^|[^a-z0-9])${escapedSkill}($|[^a-z0-9])`,
      "i"
    );

    return regex.test(normalizedDescription);
  });

  // Normalize user's skills
  const normalizedUserSkills = userSkills.map((skill) =>
    skill.trim().toLowerCase()
  );

  // Find matching skills
  const matchedSkills = extractedKeywords.filter((skill) =>
    normalizedUserSkills.includes(skill.toLowerCase())
  );

  // Find missing skills
  const missingSkills = extractedKeywords.filter(
    (skill) => !normalizedUserSkills.includes(skill.toLowerCase())
  );

  // Calculate match percentage
  const matchPercentage =
    extractedKeywords.length > 0
      ? Math.round(
          (matchedSkills.length / extractedKeywords.length) * 100
        )
      : 0;

  return {
    totalKeywords: extractedKeywords.length,
    matchedCount: matchedSkills.length,
    missingCount: missingSkills.length,
    matchPercentage,
    matchedSkills,
    missingSkills,
    extractedKeywords,
  };
};

module.exports = { analyzeJobDescription };