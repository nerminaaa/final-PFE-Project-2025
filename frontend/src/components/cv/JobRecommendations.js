import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getJobRecommendations, getUserCV } from "../../services/cv";

const JobRecommendations = () => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hasCV, setHasCV] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();

  const fetchRecommendations = useCallback(async (showRefreshing = false) => {
    try {
      if (showRefreshing) setRefreshing(true);
      else setLoading(true);

      setError(null);
      const data = await getJobRecommendations();
      console.log("Received recommendations:", data);
      setRecommendations(data || []);
    } catch (err) {
      console.error("Error fetching recommendations:", err);
      setError(
        err.message ||
          "Failed to load job recommendations. Please try again later."
      );
    } finally {
      setLoading(false);
      if (showRefreshing) setRefreshing(false);
    }
  }, []);

  const checkCV = useCallback(async () => {
    try {
      setLoading(true);
      const cv = await getUserCV();

      if (cv) {
        setHasCV(true);
        fetchRecommendations();
      } else {
        setHasCV(false);
        setLoading(false);
      }
    } catch (err) {
      console.error("Error checking CV:", err);
      setHasCV(false);
      setLoading(false);
    }
  }, [fetchRecommendations]);

  useEffect(() => {
    checkCV();
  }, [checkCV]);

  const handleRefresh = () => {
    fetchRecommendations(true);
  };

  if (loading && !refreshing) {
    return (
      <div className="relative max-w-5xl mx-auto px-6 py-12 md:py-16">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 via-fuchsia-500/5 to-transparent pointer-events-none" />
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold tracking-tight mb-10 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
            Job Recommendations
          </h1>
          <div className="relative rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl p-12 shadow-sm">
            <div className="mx-auto mb-8 w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500/15 via-violet-500/15 to-fuchsia-500/15 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-indigo-600 dark:text-indigo-300 animate-spin-slow"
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
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Loading your personalized job recommendations...
            </p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 animate-pulse">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-200/60 dark:border-white/10 bg-white/60 dark:bg-slate-900/40 backdrop-blur p-5 flex flex-col gap-3"
                >
                  <div className="h-4 w-2/3 bg-slate-200/70 dark:bg-slate-700/60 rounded" />
                  <div className="h-3 w-1/2 bg-slate-200/60 dark:bg-slate-700/50 rounded" />
                  <div className="h-3 w-full bg-slate-200/50 dark:bg-slate-700/40 rounded" />
                  <div className="h-3 w-4/5 bg-slate-200/50 dark:bg-slate-700/40 rounded" />
                  <div className="mt-auto h-6 w-24 bg-slate-200/60 dark:bg-slate-700/50 rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!hasCV) {
    return (
      <div className="relative max-w-4xl mx-auto px-6 py-12 md:py-16">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 via-fuchsia-500/5 to-transparent pointer-events-none" />
        <h1 className="text-3xl font-bold tracking-tight mb-10 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300 text-center">
          Job Recommendations
        </h1>
        <div className="rounded-2xl border border-amber-300/50 dark:border-amber-400/30 bg-amber-50/80 dark:bg-amber-500/10 backdrop-blur-xl p-10 shadow-sm text-center">
          <div className="mx-auto mb-6 w-14 h-14 rounded-full bg-amber-400/20 dark:bg-amber-400/15 flex items-center justify-center">
            <svg
              className="w-7 h-7 text-amber-600 dark:text-amber-300"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 12h.01" />
              <path d="M19.07 4.93a10 10 0 1 1-14.14 0" />
              <path d="M12 2v2" />
              <path d="m2 12 2-.5" />
              <path d="m20 12 2-.5" />
              <path d="M12 22v-2" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-3">
            Upload Your CV to Get Started
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 max-w-md mx-auto mb-8">
            To see personalized job matches tailored to your profile, please
            upload your CV so we can analyze your skills.
          </p>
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
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            Upload CV
          </button>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="relative max-w-4xl mx-auto px-6 py-12 md:py-16">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 via-fuchsia-500/5 to-transparent pointer-events-none" />
        <h1 className="text-3xl font-bold tracking-tight mb-10 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
          Job Recommendations
        </h1>
        <div className="rounded-2xl border border-red-300/60 dark:border-red-500/40 bg-red-50/80 dark:bg-red-500/10 backdrop-blur-xl p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-red-700 dark:text-red-300 mb-3">
            Something went wrong
          </h2>
          <p className="text-sm text-red-700 dark:text-red-300 mb-4">{error}</p>
          <p className="text-xs text-red-600/80 dark:text-red-400/80 mb-8">
            Your CV may still be processing. Try refreshing shortly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white text-sm font-medium shadow-sm hover:shadow-md transition disabled:opacity-50"
            >
              {refreshing && (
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
              )}
              {refreshing ? "Refreshing..." : "Refresh"}
            </button>
            <button
              onClick={() => navigate("/jobs")}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700/60 transition"
            >
              Browse All Jobs
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative max-w-5xl mx-auto px-6 py-12 md:py-16">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 via-fuchsia-500/5 to-transparent pointer-events-none" />
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
          Recommended Jobs
        </h1>
        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700/60 transition disabled:opacity-50"
        >
          {refreshing && (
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
          )}
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {refreshing && (
        <div className="mb-6 inline-flex items-center gap-2 text-[11px] font-medium px-3 py-1.5 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">
          <svg
            className="w-3.5 h-3.5 animate-spin"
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
          Updating recommendations
        </div>
      )}

      {recommendations.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl p-12 text-center shadow-sm">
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
          <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-100 mb-3">
            No recommendations yet
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-8">
            We couldn't find matches for your profile right now. This might be
            because your CV is still processing, there are no matching roles
            yet, or you could add more detail to your CV.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white text-sm font-medium shadow-sm hover:shadow-md transition disabled:opacity-50"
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
                <path d="M12 5v4" />
                <path d="M12 15v4" />
                <path d="M19 12h-4" />
                <path d="M9 12H5" />
                <path d="m16 8 3-3" />
                <path d="M5 19l3-3" />
                <path d="m16 16 3 3" />
                <path d="M5 5l3 3" />
              </svg>
              Try Again
            </button>
            <Link
              to="/jobs"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700/60 transition"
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
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              Browse Jobs
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {recommendations.map((job) => {
            const matchPct = Math.round((job.score || 0) * 100);
            const reason =
              job.matchReason ||
              "Your profile aligns with this role's requirements.";
            return (
              <div
                key={job.id}
                className="group relative rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl shadow-sm shadow-indigo-500/5 dark:shadow-black/30 hover:shadow-md hover:shadow-indigo-500/10 transition overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition pointer-events-none bg-gradient-to-br from-indigo-500/5 via-violet-500/10 to-fuchsia-500/5" />
                <div className="p-6 relative z-10 flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100 leading-snug mb-1 line-clamp-2">
                        {job.title}
                      </h2>
                      <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        {job.company}
                        {job.location && (
                          <span className="text-slate-400 dark:text-slate-500">
                            {" "}
                            • {job.location}
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="shrink-0 text-[10px] font-semibold px-3 py-1.5 rounded-full bg-emerald-400/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30 backdrop-blur-sm">
                      {matchPct}% Match
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[11px] uppercase tracking-wide font-semibold text-slate-500 dark:text-slate-400">
                      Match Reason
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed line-clamp-3">
                      {reason}
                    </p>
                  </div>
                  {job.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3">
                      {job.description}
                    </p>
                  )}
                  <div className="mt-2 flex justify-end">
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

export default JobRecommendations;
