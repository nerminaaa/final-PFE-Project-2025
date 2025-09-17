import React, { useState, useEffect } from "react";
import { getEmployeeRecommendations, getAllJobs } from "../../services/admin";

const EmployeeRecommendations = () => {
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Fetch all jobs when the component mounts
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const response = await getAllJobs();
        if (response.success) {
          setJobs(response.jobs);
          if (response.jobs.length > 0) {
            setSelectedJobId(response.jobs[0].id);
          }
        } else {
          setError(response.message || "Failed to load jobs");
        }
      } catch (err) {
        setError(err.message || "Failed to load jobs");
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // Fetch recommendations for selected job
  const fetchRecommendations = async () => {
    if (!selectedJobId) return;
    try {
      setLoading(true);
      setError(null);
      const response = await getEmployeeRecommendations(selectedJobId);
      if (response.success) {
        if (response.recommendations && response.recommendations.length > 0) {
          const dataWithUsers = response.recommendations.map((rec) => {
            if (!rec.user || !rec.user.name) {
              return {
                ...rec,
                user: rec.user || {
                  name: rec.cv_data?.full_name || "Unknown",
                  email: rec.email || "unknown@example.com",
                },
                cv: rec.cv || {
                  id: rec.cv?.id || null,
                  skills: rec.skills || rec.cv_data?.skills || [],
                  experiences:
                    rec.experiences || rec.cv_data?.experiences || [],
                  education: rec.education || rec.cv_data?.education || [],
                },
              };
            }
            return rec;
          });
          const normalizedData = dataWithUsers.map((rec) => {
            let score = rec.combined_score || 0;
            if (score > 1) score = score / 100; // normalize percentage values
            return { ...rec, combined_score: score };
          });
          normalizedData.sort((a, b) => b.combined_score - a.combined_score);
          setRecommendations(normalizedData);
        } else {
          setRecommendations([]);
        }
      } else {
        setError(
          "Failed to get recommendations: " +
            (response.message || "Unknown error")
        );
        setRecommendations([]);
      }
    } catch (err) {
      setError(
        err.message || "An error occurred while fetching recommendations"
      );
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  };

  const handleJobChange = (e) => setSelectedJobId(e.target.value);
  const openCandidateDetail = (candidate) => {
    setSelectedCandidate(candidate);
    setShowDetailModal(true);
  };
  const closeCandidateDetail = () => {
    setShowDetailModal(false);
    setSelectedCandidate(null);
  };

  // Theming helper classes (aligned with Dashboard)
  const glassCard =
    "rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl shadow-sm shadow-indigo-500/5 dark:shadow-black/30";
  const gradientButton =
    "inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white text-sm font-medium shadow-sm hover:shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 disabled:opacity-50";

  const exportCsv = () => {
    const header = ["Rank", "Name", "Email", "Score", "Skills"];
    const rows = recommendations.map((candidate, index) => [
      index + 1,
      candidate.user?.name === "Unknown"
        ? candidate.full_name ||
          candidate.cv_data?.full_name ||
          "Unnamed Candidate"
        : candidate.user?.name ||
          candidate.full_name ||
          candidate.cv_data?.full_name ||
          "Unknown",
      candidate.email || candidate.user?.email || "N/A",
      (candidate.combined_score * 100).toFixed(2) + "%",
      (candidate.cv?.skills || candidate.skills || []).join(", "),
    ]);
    const csvContent = [
      header.join(","),
      ...rows.map((row) =>
        row
          .map((cell) => (cell.toString().includes(",") ? `"${cell}"` : cell))
          .join(",")
      ),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "candidate_recommendations.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const sortRecommendations = (sortOrder) => {
    let sorted = [...recommendations];
    if (sortOrder === "score-desc") {
      sorted.sort(
        (a, b) =>
          parseFloat(b.combined_score || 0) - parseFloat(a.combined_score || 0)
      );
    } else if (sortOrder === "score-asc") {
      sorted.sort(
        (a, b) =>
          parseFloat(a.combined_score || 0) - parseFloat(b.combined_score || 0)
      );
    } else if (sortOrder === "name-asc") {
      sorted.sort((a, b) => {
        const nameA = a.user?.name || a.full_name || a.cv_data?.full_name || "";
        const nameB = b.user?.name || b.full_name || b.cv_data?.full_name || "";
        return nameA.localeCompare(nameB);
      });
    } else if (sortOrder === "name-desc") {
      sorted.sort((a, b) => {
        const nameA = a.user?.name || a.full_name || a.cv_data?.full_name || "";
        const nameB = b.user?.name || b.full_name || b.cv_data?.full_name || "";
        return nameB.localeCompare(nameA);
      });
    }
    setRecommendations(sorted);
  };

  const loadingSkeleton = (
    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-pulse">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="rounded-xl border border-slate-200/60 dark:border-white/10 bg-white/70 dark:bg-slate-900/50 backdrop-blur-xl p-5 flex flex-col gap-4"
        >
          <div className="flex justify-between items-start gap-4">
            <div className="space-y-2 flex-1">
              <div className="h-4 w-2/3 bg-slate-200/70 dark:bg-slate-700/60 rounded" />
              <div className="h-3 w-1/2 bg-slate-200/60 dark:bg-slate-700/50 rounded" />
            </div>
            <div className="h-6 w-16 bg-slate-200/60 dark:bg-slate-700/50 rounded-full" />
          </div>
          <div className="h-3 w-full bg-slate-200/50 dark:bg-slate-700/40 rounded" />
          <div className="h-3 w-4/5 bg-slate-200/50 dark:bg-slate-700/40 rounded" />
          <div className="mt-auto flex gap-2">
            <div className="h-6 w-20 bg-slate-200/60 dark:bg-slate-700/50 rounded" />
            <div className="h-6 w-24 bg-slate-200/60 dark:bg-slate-700/50 rounded" />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-16">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 via-fuchsia-500/5 to-transparent pointer-events-none" />
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
            Employee Recommendations
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-md">
            Discover top matching candidates for your job listings.
          </p>
        </div>
        <div className="flex items-end gap-4 w-full md:w-auto">
          <div className="flex-1 md:flex-none md:w-72">
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400 mb-2">
              Select Job
            </label>
            <select
              className="w-full text-sm px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:opacity-50"
              value={selectedJobId}
              onChange={handleJobChange}
              disabled={loading || jobs.length === 0}
            >
              {jobs.length === 0 && <option value="">No jobs available</option>}
              {jobs.map((job) => (
                <option key={job.id} value={job.id}>
                  {job.title} - {job.company}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={fetchRecommendations}
            disabled={loading || !selectedJobId}
            className={gradientButton}
          >
            {loading ? (
              <>
                <svg
                  className="w-4 h-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2v4" />
                  <path d="M12 18v4" />
                  <path d="m4.93 4.93 2.83 2.83" />
                  <path d="m16.24 16.24 2.83 2.83" />
                  <path d="M2 12h4" />
                  <path d="M18 12h4" />
                  <path d="m6.76 17.24-2.83 2.83" />
                  <path d="m19.07 4.93-2.83 2.83" />
                </svg>
                Loading
              </>
            ) : (
              <>Find Candidates</>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-8 rounded-2xl border border-red-300/60 dark:border-red-500/40 bg-red-50/80 dark:bg-red-500/10 backdrop-blur-xl p-6 flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1 text-sm text-red-700 dark:text-red-300">
            {error}
            <div className="text-xs mt-1 opacity-80">
              You can retry fetching recommendations.
            </div>
          </div>
          <button
            onClick={fetchRecommendations}
            className="px-4 py-2 rounded-lg bg-red-600/90 hover:bg-red-600 text-white text-sm font-medium transition"
          >
            Retry
          </button>
        </div>
      )}

      {recommendations.length > 0 && !loading && (
        <div className={`${glassCard} p-8 mb-12`}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <h3 className="text-xl md:text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
              {recommendations.length} Candidate
              {recommendations.length !== 1 ? "s" : ""} Found
            </h3>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={exportCsv}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium shadow-sm transition"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
                Export CSV
              </button>
              <select
                onChange={(e) => sortRecommendations(e.target.value)}
                className="text-sm px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-slate-700 dark:text-slate-200 focus:outline-none"
                defaultValue="score-desc"
              >
                <option value="score-desc">Highest Score</option>
                <option value="score-asc">Lowest Score</option>
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
              </select>
            </div>
          </div>
          <div className="mb-10 text-xs text-slate-500 dark:text-slate-400">
            Ranked by combined match score for the selected job.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {recommendations.map((candidate, index) => {
              const name =
                candidate.user?.name === "Unknown"
                  ? candidate.full_name ||
                    candidate.cv_data?.full_name ||
                    "Unnamed Candidate"
                  : candidate.user?.name ||
                    candidate.full_name ||
                    candidate.cv_data?.full_name ||
                    "N/A";
              const email = candidate.email || candidate.user?.email || "N/A";
              const scorePct = Math.min(
                100,
                (candidate.combined_score * 100).toFixed(0)
              );
              const skills = (
                candidate.cv?.skills ||
                candidate.skills ||
                []
              ).slice(0, 6);
              const extraSkills =
                (candidate.cv?.skills || candidate.skills || []).length -
                skills.length;
              return (
                <div
                  key={index}
                  className="group relative rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl p-5 flex flex-col shadow-sm hover:shadow-md hover:shadow-indigo-500/10 dark:shadow-black/30 transition overflow-hidden"
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition pointer-events-none bg-gradient-to-br from-indigo-500/5 via-violet-500/10 to-fuchsia-500/5" />
                  <div className="relative z-10 flex flex-col gap-4 h-full">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                            #{index + 1}
                          </span>
                          <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug line-clamp-2">
                            {name}
                          </h4>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                          {email}
                        </p>
                      </div>
                      <div className="shrink-0 text-[10px] font-semibold px-3 py-1.5 rounded-full bg-emerald-400/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30 backdrop-blur-sm">
                        {scorePct}% Match
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 w-full rounded-full bg-slate-200/70 dark:bg-slate-700/50 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500"
                          style={{ width: `${scorePct}%` }}
                        />
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {skills.map((skill, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-medium px-2 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20"
                          >
                            {skill}
                          </span>
                        ))}
                        {extraSkills > 0 && (
                          <span className="text-[10px] font-medium px-2 py-1 rounded-full bg-slate-400/10 text-slate-600 dark:text-slate-300 border border-slate-500/20">
                            +{extraSkills} more
                          </span>
                        )}
                        {skills.length === 0 && (
                          <span className="text-[10px] font-medium px-2 py-1 rounded-full bg-slate-400/10 text-slate-500 dark:text-slate-400 border border-slate-500/20">
                            No skills
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="mt-auto flex justify-end">
                      <button
                        onClick={() => openCandidateDetail(candidate)}
                        className="text-[11px] font-medium text-indigo-600 dark:text-indigo-300 hover:text-fuchsia-600 dark:hover:text-fuchsia-300 transition inline-flex items-center gap-1"
                      >
                        View Details
                        <svg
                          className="w-3.5 h-3.5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!loading && recommendations.length === 0 && !error && (
        <div className={`${glassCard} p-12 text-center`}>
          <div className="mx-auto mb-8 w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500/15 via-violet-500/15 to-fuchsia-500/15 flex items-center justify-center">
            <svg
              className="w-10 h-10 text-slate-500 dark:text-slate-300"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3v1" />
              <path d="M12 20v1" />
              <path d="M3 12h1" />
              <path d="M20 12h1" />
              <path d="m18.36 5.64-.7.7" />
              <path d="m6.34 17.66-.7.7" />
              <path d="m5.64 5.64.7.7" />
              <path d="m17.66 17.66.7.7" />
              <circle cx="12" cy="12" r="5" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-4">
            No Candidates Yet
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-8">
            Select a job and click Find Candidates to generate ranked employee
            recommendations based on CV matches.
          </p>
          <button
            onClick={fetchRecommendations}
            disabled={loading || !selectedJobId}
            className={gradientButton}
          >
            Generate Recommendations
          </button>
        </div>
      )}

      {loading && loadingSkeleton}

      {showDetailModal && selectedCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={closeCandidateDetail}
          />
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl shadow-lg shadow-indigo-500/10 dark:shadow-black/40">
            <div className="p-8">
              <div className="flex items-start justify-between gap-6 mb-6">
                <div>
                  <h3 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
                    Candidate Profile
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Detailed candidate information and CV-derived attributes.
                  </p>
                </div>
                <button
                  onClick={closeCandidateDetail}
                  className="rounded-lg p-2 hover:bg-slate-200/60 dark:hover:bg-slate-700/60 transition text-slate-500 dark:text-slate-400"
                  aria-label="Close"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-slate-800/60 backdrop-blur p-6">
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-4">
                      Candidate Information
                    </h4>
                    <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      <p>
                        <span className="font-medium">Name:</span>{" "}
                        {selectedCandidate.user?.name ||
                          selectedCandidate.cv_data?.full_name ||
                          "N/A"}
                      </p>
                      <p>
                        <span className="font-medium">Email:</span>{" "}
                        {selectedCandidate.email ||
                          selectedCandidate.user?.email ||
                          selectedCandidate.cv_data?.email ||
                          "N/A"}
                      </p>
                      {selectedCandidate.cv_data?.phone && (
                        <p>
                          <span className="font-medium">Phone:</span>{" "}
                          {selectedCandidate.cv_data.phone}
                        </p>
                      )}
                      <p>
                        <span className="font-medium">Match Score:</span>{" "}
                        <span className="text-indigo-600 dark:text-indigo-300 font-semibold">
                          {(selectedCandidate.combined_score * 100).toFixed(2)}%
                        </span>
                      </p>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">
                      Skills
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        selectedCandidate.cv?.skills ||
                        selectedCandidate.skills ||
                        selectedCandidate.cv_data?.skills ||
                        []
                      ).map((skill, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-medium px-2 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20"
                        >
                          {skill}
                        </span>
                      ))}
                      {!(
                        selectedCandidate.cv?.skills ||
                        selectedCandidate.skills ||
                        selectedCandidate.cv_data?.skills ||
                        []
                      ).length && (
                        <span className="text-[11px] font-medium px-2 py-1 rounded-full bg-slate-400/10 text-slate-500 dark:text-slate-400 border border-slate-500/20">
                          No skills listed
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="space-y-8">
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">
                      Experience
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                      {(
                        selectedCandidate.cv?.experiences ||
                        selectedCandidate.experiences ||
                        selectedCandidate.cv_data?.experiences ||
                        []
                      ).map((exp, i) => (
                        <li key={i}>{exp}</li>
                      ))}
                      {!(
                        selectedCandidate.cv?.experiences ||
                        selectedCandidate.experiences ||
                        selectedCandidate.cv_data?.experiences ||
                        []
                      ).length && (
                        <li className="list-none text-slate-500 dark:text-slate-400">
                          No experience listed
                        </li>
                      )}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">
                      Education
                    </h4>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                      {(
                        selectedCandidate.cv?.education ||
                        selectedCandidate.education ||
                        selectedCandidate.cv_data?.education ||
                        []
                      ).map((edu, i) => (
                        <li key={i}>{edu}</li>
                      ))}
                      {!(
                        selectedCandidate.cv?.education ||
                        selectedCandidate.education ||
                        selectedCandidate.cv_data?.education ||
                        []
                      ).length && (
                        <li className="list-none text-slate-500 dark:text-slate-400">
                          No education listed
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="mt-10 flex flex-col md:flex-row md:justify-end gap-3">
                <button
                  onClick={closeCandidateDetail}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700/60 transition"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    const candidateName =
                      selectedCandidate.user?.name ||
                      selectedCandidate.cv_data?.full_name ||
                      "candidate";
                    const candidateEmail =
                      selectedCandidate.email ||
                      selectedCandidate.user?.email ||
                      selectedCandidate.cv_data?.email;
                    if (candidateEmail) {
                      const subject = encodeURIComponent("Job Opportunity");
                      const body = encodeURIComponent(
                        `Dear ${candidateName},\n\nI found your profile interesting for a position we have available. Would you be available for a discussion?\n\nBest regards,\n[Your Name]`
                      );
                      window.open(
                        `mailto:${candidateEmail}?subject=${subject}&body=${body}`
                      );
                    } else {
                      alert(`No email available for ${candidateName}`);
                    }
                  }}
                  className={gradientButton}
                >
                  Email Candidate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeRecommendations;
