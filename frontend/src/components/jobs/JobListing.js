import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { fetchJobs } from "../../services/job";
import { AuthContext } from "../../contexts/AuthContext";

const JobListing = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAdmin } = useContext(AuthContext);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchJobs();
        setJobs(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setError("Failed to load jobs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-16">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 via-fuchsia-500/5 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
            Available Jobs
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Browse open positions and explore opportunities.
          </p>
        </div>
        {isAdmin && (
          <Link
            to="/admin/jobs/create"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white text-sm font-medium shadow-sm hover:shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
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
              <path d="M12 5v14M5 12h14" />
            </svg>
            Post New Job
          </Link>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="mb-8 rounded-lg border border-red-300/60 dark:border-red-500/40 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 px-4 py-3 text-sm">
          {error}
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="relative rounded-xl border border-slate-200/60 dark:border-white/10 bg-white/70 dark:bg-slate-900/40 backdrop-blur-xl p-6 h-60 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent dark:from-white/5 pointer-events-none" />
              <div className="h-5 w-40 bg-slate-200/80 dark:bg-slate-700/70 rounded mb-4" />
              <div className="h-4 w-28 bg-slate-200/70 dark:bg-slate-700/60 rounded mb-3" />
              <div className="space-y-2 mb-6">
                <div className="h-3 w-full bg-slate-200/60 dark:bg-slate-700/50 rounded" />
                <div className="h-3 w-5/6 bg-slate-200/60 dark:bg-slate-700/50 rounded" />
                <div className="h-3 w-2/3 bg-slate-200/60 dark:bg-slate-700/50 rounded" />
              </div>
              <div className="h-8 w-28 bg-slate-200/70 dark:bg-slate-700/60 rounded ml-auto" />
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && jobs.length === 0 && (
        <div className="text-center py-24 rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-slate-900/40 backdrop-blur-xl">
          <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500/15 via-violet-500/15 to-fuchsia-500/15 flex items-center justify-center">
            <svg
              className="w-7 h-7 text-indigo-500/70 dark:text-indigo-300/70"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 19V6" />
              <path d="m5 12 7-7 7 7" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
            No jobs available
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
            Check back later or, if you're an admin, post a new position to get
            started.
          </p>
          {isAdmin && (
            <Link
              to="/admin/jobs/create"
              className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white text-sm font-medium shadow-sm hover:shadow-md transition"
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
                <path d="M12 5v14M5 12h14" />
              </svg>
              Create Job
            </Link>
          )}
        </div>
      )}

      {/* Job Grid */}
      {!loading && !error && jobs.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {jobs.map((job) => {
            const isActive = job.isActive !== false; // default true
            const requirementsPreview = Array.isArray(job.requirements)
              ? job.requirements.slice(0, 3)
              : [];
            return (
              <div
                key={job.id}
                className="group relative rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl shadow-sm shadow-indigo-500/5 dark:shadow-black/30 hover:shadow-md hover:shadow-indigo-500/10 transition overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition pointer-events-none bg-gradient-to-br from-indigo-500/5 via-violet-500/10 to-fuchsia-500/5" />
                <div className="p-6 flex flex-col h-full relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 leading-snug line-clamp-2">
                      {job.title}
                    </h2>
                    <span
                      className={`shrink-0 text-[10px] uppercase tracking-wide font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm ${
                        isActive
                          ? "bg-emerald-400/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/30"
                          : "bg-slate-400/10 text-slate-600 dark:text-slate-300 border-slate-500/30"
                      }`}
                    >
                      {isActive ? "Active" : "Closed"}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-3 flex items-center gap-2">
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
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 line-clamp-3 mb-4">
                    {job.description}
                  </p>
                  {requirementsPreview.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-5">
                      {requirementsPreview.map((req, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-medium px-2 py-1 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20"
                        >
                          {req}
                        </span>
                      ))}
                      {Array.isArray(job.requirements) &&
                        job.requirements.length > 3 && (
                          <span className="text-[10px] font-medium px-2 py-1 rounded-full bg-slate-500/10 dark:bg-slate-500/20 text-slate-600 dark:text-slate-300 border border-slate-500/20">
                            +{job.requirements.length - 3} more
                          </span>
                        )}
                    </div>
                  )}
                  <div className="mt-auto flex justify-end">
                    <Link
                      to={`/jobs/${job.id}`}
                      className="relative inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-300 hover:text-fuchsia-600 dark:hover:text-fuchsia-300 transition"
                    >
                      View Details
                      <svg
                        className="w-4 h-4"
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
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default JobListing;
