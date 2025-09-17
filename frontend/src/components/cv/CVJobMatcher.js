import React, { useState } from "react";
import { getJobRecommendationsWithCVUpload } from "../../services/cv";

const CVJobMatcher = () => {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sortCriterion, setSortCriterion] = useState("match_score"); // Default sort by match score

  // Define sorting options
  const sortOptions = [
    { value: "match_score", label: "Match Score (Default)" },
    { value: "similarity_score", label: "Similarity Score" },
    { value: "skills_score", label: "Skills Score" },
    { value: "combined_score", label: "Combined Score" },
  ];

  // Function to sort job recommendations based on selected criterion
  const sortJobRecommendations = (jobs) => {
    if (!jobs) return [];
    return [...jobs].sort((a, b) => b[sortCriterion] - a[sortCriterion]);
  };

  const handleFileChange = (e) => {
    if (e.target.files?.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setError("Please upload a CV file");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const data = await getJobRecommendationsWithCVUpload(
        file,
        jobDescription
      );
      setRecommendation(data);
    } catch (err) {
      console.error("Error getting job recommendations:", err);
      setError(err.message || "Failed to get job recommendations");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Job Recommendation Matcher
        </h1>

        <div className="bg-white shadow-md rounded-lg p-6 mb-8">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-medium mb-2"
                htmlFor="cv-upload"
              >
                Upload your CV
              </label>
              <input
                id="cv-upload"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="w-full border border-gray-300 p-2 rounded-md"
              />
              {file && (
                <p className="mt-2 text-sm text-green-600">
                  Selected file: {file.name}
                </p>
              )}
            </div>

            <div className="mb-6">
              <label
                className="block text-gray-700 text-sm font-medium mb-2"
                htmlFor="job-description"
              >
                Job Description (optional)
              </label>
              <textarea
                id="job-description"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste job description here to find matching jobs..."
                className="w-full border border-gray-300 p-3 rounded-md h-40 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={!file || loading}
              className={`w-full py-3 px-4 rounded-md text-white font-medium ${
                !file || loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                "Get Recommendations"
              )}
            </button>
          </form>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md mb-6">
            {error}
          </div>
        )}

        {recommendation && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              CV Analysis Results
            </h2>

            <div className="bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">
                      CV Details
                    </h3>
                    <p className="text-gray-600 mb-1">
                      <span className="font-medium">Email:</span>{" "}
                      {recommendation.cv_data.email}
                    </p>
                    <p className="text-gray-600">
                      <span className="font-medium">Filename:</span>{" "}
                      {recommendation.cv_data.filename}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">
                      Match Scores
                    </h3>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">
                            Combined Score
                          </span>
                          <span className="text-sm font-medium text-gray-700">
                            {Math.round(recommendation.combined_score * 100)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div
                            className="bg-blue-600 h-2.5 rounded-full"
                            style={{
                              width: `${Math.round(
                                recommendation.combined_score * 100
                              )}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">
                            Similarity Score
                          </span>
                          <span className="text-sm font-medium text-gray-700">
                            {Math.round(recommendation.similarity_score * 100)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div
                            className="bg-green-500 h-2.5 rounded-full"
                            style={{
                              width: `${Math.round(
                                recommendation.similarity_score * 100
                              )}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-3">
                    Skills
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {recommendation.cv_data.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-3">
                    Experience
                  </h3>
                  <ul className="list-disc pl-5 text-gray-700 space-y-1">
                    {recommendation.cv_data.experiences.map((exp, index) => (
                      <li key={index}>{exp}</li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-gray-200 pt-6 mt-6">
                  <h3 className="text-lg font-medium text-gray-800 mb-3">
                    Education
                  </h3>
                  <ul className="list-disc pl-5 text-gray-700 space-y-1">
                    {recommendation.cv_data.education.map((edu, index) => (
                      <li key={index}>{edu}</li>
                    ))}
                  </ul>
                </div>

                {recommendation.job_recommendations &&
                  recommendation.job_recommendations.length > 0 && (
                    <div className="border-t border-gray-200 pt-6 mt-6">
                      <h3 className="text-lg font-medium text-gray-800 mb-3">
                        Job Recommendations
                      </h3>

                      <div className="mb-4">
                        <label
                          className="block text-gray-700 text-sm font-medium mb-2"
                          htmlFor="sort-criterion"
                        >
                          Sort By
                        </label>
                        <select
                          id="sort-criterion"
                          value={sortCriterion}
                          onChange={(e) => setSortCriterion(e.target.value)}
                          className="w-full border border-gray-300 p-2 rounded-md"
                        >
                          {sortOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-4">
                        {sortJobRecommendations(
                          recommendation.job_recommendations
                        ).map((job, index) => (
                          <div
                            key={index}
                            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                          >
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="text-md font-semibold text-gray-800">
                                {job.title || "Job Position"}
                              </h4>
                              <div className="flex items-center bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                                <span className="font-medium mr-1">Match:</span>
                                {Math.round(job.match_score * 100)}%
                              </div>
                            </div>

                            {job.company && (
                              <p className="text-gray-600 text-sm mb-2">
                                <span className="font-medium">Company:</span>{" "}
                                {job.company}
                              </p>
                            )}

                            {job.location && (
                              <p className="text-gray-600 text-sm mb-2">
                                <span className="font-medium">Location:</span>{" "}
                                {job.location}
                              </p>
                            )}

                            {job.description && (
                              <div className="mt-3">
                                <p className="text-sm text-gray-700 line-clamp-3">
                                  {job.description}
                                </p>
                                <button
                                  onClick={() => {
                                    // You could implement modal or expandable view here
                                    alert(job.description);
                                  }}
                                  className="text-sm text-blue-600 hover:underline mt-1"
                                >
                                  Read More
                                </button>
                              </div>
                            )}

                            {job.skills && job.skills.length > 0 && (
                              <div className="mt-3">
                                <p className="text-sm font-medium text-gray-700 mb-1">
                                  Required Skills:
                                </p>
                                <div className="flex flex-wrap gap-1">
                                  {job.skills.map((skill, idx) => (
                                    <span
                                      key={idx}
                                      className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                                    >
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CVJobMatcher;
