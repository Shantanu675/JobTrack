
import { useState } from "react";
import { toast } from "react-hot-toast";
import {
  BrainCircuit,
  Sparkles,
  Target,
  CheckCircle2,
  AlertCircle,
  Search,
  Loader2,
  X,
} from "lucide-react";
import api from "../../services/api";

const SkillTag = ({ skill, type }) => {
  const styles = {
    matched: "bg-emerald-50 text-emerald-700 border-emerald-200",
    missing: "bg-red-50 text-red-700 border-red-200",
    extracted: "bg-indigo-50 text-indigo-700 border-indigo-200",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium ${styles[type]}`}
    >
      {skill}
    </span>
  );
};

const Analyzer = () => {
  const [jobDescription, setJobDescription] = useState("");
  const [skillsInput, setSkillsInput] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async (e) => {
    e.preventDefault();

    if (jobDescription.trim().length < 50) {
      toast.error("Job description must contain at least 50 characters.");
      return;
    }

    const userSkills = skillsInput
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    try {
      setLoading(true);
      setAnalysis(null);

      const response = await api.post("/analyzer", {
        jobDescription,
        userSkills,
      });

      setAnalysis(response.data.analysis);
      toast.success("Job description analyzed successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to analyze job description."
      );
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 70) return "text-emerald-600";
    if (score >= 40) return "text-amber-600";
    return "text-red-600";
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Page heading */}
      <div>
        <div className="mb-2 flex items-center gap-2">
          <div className="rounded-xl bg-indigo-100 p-2.5">
            <BrainCircuit className="h-6 w-6 text-indigo-600" />
          </div>
          <span className="text-sm font-semibold text-indigo-600">
            CAREER INTELLIGENCE
          </span>
        </div>

        <h1 className="text-2xl font-bold text-gray-900">
          Job Description Analyzer
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Compare your skills with job requirements and identify areas to improve.
        </p>
      </div>

      {/* Input form */}
      <form
        onSubmit={handleAnalyze}
        className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div className="mb-5 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-indigo-600" />
          <h2 className="font-semibold text-gray-900">
            Analyze a job opportunity
          </h2>
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Job Description
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the complete job description here..."
              rows={8}
              className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-800 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            />
            <p className="mt-1 text-right text-xs text-gray-400">
              {jobDescription.length} characters (minimum 50)
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Your Skills
            </label>
            <textarea
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              placeholder="Java, Spring Boot, React, MongoDB, SQL, Docker..."
              rows={3}
              className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-800 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            />
            <p className="mt-1 text-xs text-gray-400">
              Separate skills with commas.
            </p>
          </div>

          <button
            type="submit"
            disabled={loading || jobDescription.trim().length < 50}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Search className="h-4 w-4" />
                Analyze Job Description
              </>
            )}
          </button>
        </div>
      </form>

      {/* Analysis results */}
      {analysis && (
        <div className="space-y-6">
          {/* Score */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <div>
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-indigo-600" />
                  <h2 className="font-semibold text-gray-900">
                    Skills Match Overview
                  </h2>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Your skills compared with recognized skills in this job description.
                </p>
              </div>

              <div className="text-center">
                <p className={`text-5xl font-bold ${getScoreColor(analysis.matchPercentage)}`}>
                  {analysis.matchPercentage}%
                </p>
                <p className="mt-1 text-xs font-medium text-gray-500">
                  SKILL MATCH
                </p>
              </div>
            </div>

            <div className="mt-6 h-3 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-indigo-600 transition-all duration-700"
                style={{
                  width: `${analysis.matchPercentage}%`,
                }}
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  label: "Total Skills",
                  value: analysis.totalKeywords,
                  color: "text-gray-900",
                },
                {
                  label: "Matched",
                  value: analysis.matchedCount,
                  color: "text-emerald-600",
                },
                {
                  label: "Missing",
                  value: analysis.missingCount,
                  color: "text-red-600",
                },
                {
                  label: "Match",
                  value: `${analysis.matchPercentage}%`,
                  color: "text-indigo-600",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-gray-50 p-4"
                >
                  <p className="text-xs text-gray-500">{item.label}</p>
                  <p className={`mt-1 text-2xl font-bold ${item.color}`}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Matched and missing skills */}
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <h3 className="font-semibold text-gray-900">
                  Matched Skills
                </h3>
                <span className="ml-auto rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  {analysis.matchedCount}
                </span>
              </div>

              {analysis.matchedSkills.length ? (
                <div className="flex flex-wrap gap-2">
                  {analysis.matchedSkills.map((skill) => (
                    <SkillTag key={skill} skill={skill} type="matched" />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400">
                  No matching skills found.
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-red-500" />
                <h3 className="font-semibold text-gray-900">
                  Skills to Improve
                </h3>
                <span className="ml-auto rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">
                  {analysis.missingCount}
                </span>
              </div>

              {analysis.missingSkills.length ? (
                <div className="flex flex-wrap gap-2">
                  {analysis.missingSkills.map((skill) => (
                    <SkillTag key={skill} skill={skill} type="missing" />
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400">
                  No missing recognized skills found.
                </p>
              )}
            </div>
          </div>

          {/* Extracted keywords */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              <h3 className="font-semibold text-gray-900">
                Extracted Job Requirements
              </h3>
            </div>

            {analysis.extractedKeywords.length ? (
              <div className="flex flex-wrap gap-2">
                {analysis.extractedKeywords.map((skill) => (
                  <SkillTag key={skill} skill={skill} type="extracted" />
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">
                No recognized skills were found in this description.
              </p>
            )}
          </div>

          <p className="text-xs text-gray-400">
            This score measures overlap with recognized skill keywords only. It
            is not an ATS score, hiring prediction, or assessment of your actual proficiency.
          </p>

          <button
            onClick={() => setAnalysis(null)}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-indigo-600"
          >
            <X className="h-4 w-4" />
            Clear results
          </button>
        </div>
      )}
    </div>
  );
};

export default Analyzer;
