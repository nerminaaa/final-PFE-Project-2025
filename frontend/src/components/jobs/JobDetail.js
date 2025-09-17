import React, { useState, useEffect, useContext, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { fetchJobById, deleteJob } from "../../services/job";
import { AuthContext } from "../../contexts/AuthContext";

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useContext(AuthContext);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    let active = true;
    const loadJob = async () => {
      try {
        setLoading(true);
        const jobData = await fetchJobById(id);
        if (!active) return;
        setJob(jobData);
        setError(null);
      } catch (err) {
        console.error("Error fetching job details:", err);
        if (active)
          setError("Failed to load job details. Please try again later.");
      } finally {
        if (active) setLoading(false);
      }
    };
    loadJob();
    return () => {
      active = false;
    };
  }, [id]);

  const handleDelete = useCallback(async () => {
    try {
      await deleteJob(id);
      navigate("/jobs", { state: { message: "Job deleted successfully" } });
    } catch (err) {
      console.error("Error deleting job:", err);
      setError("Failed to delete job. Please try again later.");
      setShowDeleteModal(false);
    }
  }, [id, navigate]);

  // Close modal on ESC
  useEffect(() => {
    if (!showDeleteModal) return;
    const onKey = (e) => {
      if (e.key === "Escape") setShowDeleteModal(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showDeleteModal]);

  const createdDate = job?.createdAt
    ? new Date(job.createdAt).toLocaleDateString()
    : "";
  const isActive = job?.isActive !== false; // default true

  return (
    <div className="relative max-w-5xl mx-auto px-6 py-12 md:py-16">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 via-fuchsia-500/5 to-transparent pointer-events-none" />

      {error && (
        <div className="mb-6 rounded-lg border border-red-300/60 dark:border-red-500/40 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 px-4 py-3 text-sm">
          {error}
        </div>
      )}

      {/* Skeleton while loading */}
      {loading && (
        <div className="relative rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-slate-900/50 backdrop-blur-xl p-8 shadow-sm animate-pulse">
          <div className="h-8 w-2/3 bg-slate-200/70 dark:bg-slate-700/60 rounded mb-4" />
          <div className="h-4 w-1/3 bg-slate-200/60 dark:bg-slate-700/50 rounded mb-6" />
          <div className="space-y-2 mb-8">
            <div className="h-3 w-full bg-slate-200/60 dark:bg-slate-700/50 rounded" />
            <div className="h-3 w-5/6 bg-slate-200/60 dark:bg-slate-700/50 rounded" />
            <div className="h-3 w-4/6 bg-slate-200/60 dark:bg-slate-700/50 rounded" />
          </div>
          <div className="flex gap-2">
            <div className="h-8 w-24 bg-slate-200/60 dark:bg-slate-700/50 rounded" />
            <div className="h-8 w-28 bg-slate-200/60 dark:bg-slate-700/50 rounded" />
          </div>
        </div>
      )}

      {!loading && !job && !error && (
        <div className="text-center py-24 rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-slate-900/50 backdrop-blur-xl">
          <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500/15 via-violet-500/15 to-fuchsia-500/15 flex items-center justify-center">
            <svg
              className="w-7 h-7 text-slate-500 dark:text-slate-300"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m12 8-4 4 4 4" />
              <path d="m16 8-4 4 4 4" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
            Job not found
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            It may have been removed or the link is incorrect.
          </p>
          <Link
            to="/jobs"
            className="inline-flex items-center gap-1.5 mt-6 text-sm font-medium text-indigo-600 dark:text-indigo-300 hover:text-fuchsia-600 dark:hover:text-fuchsia-300"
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
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back to Jobs
          </Link>
        </div>
      )}

      {!loading && job && (
        <div className="relative rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl shadow-sm shadow-indigo-500/5 dark:shadow-black/30 p-8">
          <div className="absolute inset-0 pointer-events-none opacity-0 bg-gradient-to-br from-indigo-500/5 via-violet-500/10 to-fuchsia-500/5" />
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
            <div className="space-y-3">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300 leading-tight">
                  {job.title}
                </h1>
                <span
                  className={`text-[10px] uppercase tracking-wide font-semibold px-3 py-1 rounded-full border backdrop-blur-sm ${
                    isActive
                      ? "bg-emerald-400/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/30"
                      : "bg-slate-400/10 text-slate-600 dark:text-slate-300 border-slate-500/30"
                  }`}
                >
                  {isActive ? "Active" : "Closed"}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="inline-flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 text-indigo-500/80 dark:text-indigo-300/70"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 7l9-4 9 4-9 4-9-4v10l9 4 9-4V7" />
                  </svg>
                  {job.company}
                </span>
                {job.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <svg
                      className="w-4 h-4 text-violet-500/70 dark:text-violet-300/70"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {job.location}
                  </span>
                )}
                {createdDate && (
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <svg
                      className="w-3.5 h-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 4h18" />
                      <path d="M8 2v4" />
                      <path d="M16 2v4" />
                      <rect width="18" height="18" x="3" y="4" rx="2" />
                      <path d="M8 11h8" />
                      <path d="M8 15h6" />
                    </svg>
                    Posted {createdDate}
                  </span>
                )}
              </p>
            </div>
            {isAdmin && (
              <div className="flex items-center gap-3">
                <Link
                  to={`/admin/jobs/edit/${job.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium shadow-sm hover:shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50"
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
                    <path d="M11 4H4a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5Z" />
                  </svg>
                  Edit
                </Link>
                <button
                  onClick={() => setShowDeleteModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-red-600/90 hover:bg-red-600 text-white text-sm font-medium shadow-sm hover:shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50"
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
                    <path d="M3 6h18" />
                    <path d="M8 6v12" />
                    <path d="M16 6v12" />
                    <path d="M5 6l1 14c.1 1 1 2 2 2h8c1 0 1.9-1 2-2l1-14" />
                    <path d="M10 6V4h4v2" />
                  </svg>
                  Delete
                </button>
              </div>
            )}
          </div>

          <div className="space-y-10">
            <section>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">
                Description
              </h2>
              <p className="text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed text-sm">
                {job.description}
              </p>
            </section>

            {job.requirements && job.requirements.length > 0 && (
              <section>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-4">
                  Requirements
                </h2>
                <div className="flex flex-wrap gap-2">
                  {job.requirements.map((req, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-medium px-3 py-1.5 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20"
                    >
                      {req}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {job.responsibilities && job.responsibilities.length > 0 && (
              <section>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-4">
                  Responsibilities
                </h2>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5 marker:text-indigo-500 dark:marker:text-indigo-300">
                  {job.responsibilities.map((resp, i) => (
                    <li key={i}>{resp}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mt-12">
            <Link
              to="/jobs"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-300 hover:text-fuchsia-600 dark:hover:text-fuchsia-300 transition"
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
                <path d="m15 18-6-6 6-6" />
              </svg>
              Back to Jobs
            </Link>
            <button
              onClick={() => navigate("/profile/cv")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white text-sm font-medium shadow-sm hover:shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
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
                <path d="m12 19-7-7 7-7" />
                <path d="M5 12h14" />
              </svg>
              Apply with Your CV
            </button>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm"
            onClick={() => setShowDeleteModal(false)}
          />
          <div className="relative w-full max-w-md rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/90 dark:bg-slate-900/70 backdrop-blur-xl shadow-lg shadow-indigo-500/10 dark:shadow-black/40 p-6">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                Confirm Delete
              </h3>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="p-1.5 rounded-md text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 transition"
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
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
              Are you sure you want to delete this job? This action cannot be
              undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700/60 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-600/90 hover:bg-red-600 text-white text-sm font-medium shadow-sm hover:shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50"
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
                  <path d="M3 6h18" />
                  <path d="M8 6v12" />
                  <path d="M16 6v12" />
                  <path d="M5 6l1 14c.1 1 1 2 2 2h8c1 0 1.9-1 2-2l1-14" />
                  <path d="M10 6V4h4v2" />
                </svg>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetail;
