// src/components/admin/Dashboard.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProcessingControls from "./ProcessingControls";
import { fetchJobs } from "../../services/job";

const Dashboard = () => {
  // Removed CV search related state per new requirements
  const [jobs, setJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [jobsError, setJobsError] = useState(null);
  const [activeTab, setActiveTab] = useState("jobs"); // 'jobs', 'processing'

  useEffect(() => {
    // Load jobs for the jobs management tab
    const loadJobs = async () => {
      try {
        setJobsLoading(true);
        const fetchedJobs = await fetchJobs();
        setJobs(fetchedJobs);
        setJobsError(null);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setJobsError("Failed to load jobs. Please try again later.");
      } finally {
        setJobsLoading(false);
      }
    };

    if (activeTab === "jobs") {
      loadJobs();
    }
  }, [activeTab]);

  // Theming helper classes
  const glassCard =
    "rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl shadow-sm shadow-indigo-500/5 dark:shadow-black/30";
  const gradientButton =
    "inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white text-sm font-medium shadow-sm hover:shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60";

  return (
    <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-16">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 via-fuchsia-500/5 to-transparent pointer-events-none" />
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Manage jobs and processing workflows.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => setActiveTab("jobs")}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition border ${
              activeTab === "jobs"
                ? "bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white border-transparent shadow-md"
                : "bg-white/70 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700/60"
            }`}
          >
            Jobs
          </button>
          <button
            onClick={() => setActiveTab("processing")}
            className={`px-4 py-2.5 rounded-lg text-sm font-medium transition border ${
              activeTab === "processing"
                ? "bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white border-transparent shadow-md"
                : "bg-white/70 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700/60"
            }`}
          >
            Processing
          </button>
          <Link to="/admin/employee-recommendations" className={gradientButton}>
            Recommendations
          </Link>
        </div>
      </div>

      {/* Job Management Tab */}
      {activeTab === "jobs" && (
        <div className={`${glassCard} p-8 mb-10 overflow-hidden`}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <h2 className="text-xl md:text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
              Job Management
            </h2>
            <Link to="/admin/jobs/create" className={gradientButton}>
              + Post Job
            </Link>
          </div>
          {jobsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-200/60 dark:border-white/10 bg-white/70 dark:bg-slate-900/50 backdrop-blur-xl p-5 h-40 flex flex-col gap-3"
                >
                  <div className="h-5 w-2/3 bg-slate-200/70 dark:bg-slate-700/60 rounded" />
                  <div className="h-3 w-1/2 bg-slate-200/60 dark:bg-slate-700/50 rounded" />
                  <div className="h-3 w-full bg-slate-200/60 dark:bg-slate-700/50 rounded" />
                  <div className="mt-auto h-8 w-24 bg-slate-200/60 dark:bg-slate-700/50 rounded" />
                </div>
              ))}
            </div>
          ) : jobsError ? (
            <div className="rounded-lg border border-red-300/60 dark:border-red-500/40 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 px-4 py-3 text-sm">
              {jobsError}
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-24 rounded-xl border border-dashed border-slate-300 dark:border-slate-600 bg-white/60 dark:bg-slate-900/40">
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                No job listings yet.
              </p>
              <Link to="/admin/jobs/create" className={gradientButton}>
                Create Your First Job
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job) => {
                const isActive = job.isActive !== false;
                return (
                  <div
                    key={job.id}
                    className="group relative rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl p-5 flex flex-col shadow-sm hover:shadow-md hover:shadow-indigo-500/10 dark:shadow-black/30 transition overflow-hidden"
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition pointer-events-none bg-gradient-to-br from-indigo-500/5 via-violet-500/10 to-fuchsia-500/5" />
                    <div className="relative z-10">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug line-clamp-2">
                          {job.title}
                        </h3>
                        <span
                          className={`shrink-0 text-[9px] uppercase tracking-wide font-semibold px-2 py-1 rounded-full border backdrop-blur-sm ${
                            isActive
                              ? "bg-emerald-400/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/30"
                              : "bg-slate-400/10 text-slate-600 dark:text-slate-300 border-slate-500/30"
                          }`}
                        >
                          {isActive ? "Active" : "Closed"}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-2 line-clamp-1">
                        {job.company}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-4">
                        Posted {new Date(job.createdAt).toLocaleDateString()}
                      </p>
                      <div className="flex justify-end gap-2">
                        <Link
                          to={`/admin/jobs/edit/${job.id}`}
                          className="text-[11px] font-medium text-indigo-600 dark:text-indigo-300 hover:text-fuchsia-600 dark:hover:text-fuchsia-300 transition"
                        >
                          Edit
                        </Link>
                        <Link
                          to={`/jobs/${job.id}`}
                          target="_blank"
                          className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition"
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Processing Controls Tab */}
      {activeTab === "processing" && (
        <div className={`${glassCard} p-8 mb-10`}>
          <h2 className="text-xl md:text-2xl font-semibold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
            Processing Controls
          </h2>
          <ProcessingControls />
        </div>
      )}

      {/* Quick Access Cards - Shown on all tabs */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-5 text-slate-700 dark:text-slate-200">
          Quick Access
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/admin/employee-recommendations"
            className={`${glassCard} px-5 py-5 flex flex-col gap-4 hover:shadow-md hover:shadow-indigo-500/10 transition group`}
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500/15 via-violet-500/15 to-fuchsia-500/15 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-indigo-600 dark:text-indigo-300"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-slate-800 dark:text-slate-100 mb-1 text-sm">
                  Employee Recommendations
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Find best candidates for your listings
                </p>
              </div>
              <span className="ml-auto text-[10px] uppercase tracking-wide font-semibold px-2 py-1 rounded-full bg-emerald-400/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30">
                New
              </span>
            </div>
          </Link>
          <Link
            to="/admin/jobs/create"
            className={`${glassCard} px-5 py-5 flex flex-col gap-4 hover:shadow-md hover:shadow-indigo-500/10 transition group`}
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/15 via-teal-500/15 to-lime-500/15 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-emerald-600 dark:text-emerald-300"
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
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-slate-800 dark:text-slate-100 mb-1 text-sm">
                  Post New Job
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  Create a job listing
                </p>
              </div>
            </div>
          </Link>
          <Link
            to="/jobs"
            target="_blank"
            className={`${glassCard} px-5 py-5 flex flex-col gap-4 hover:shadow-md hover:shadow-indigo-500/10 transition group`}
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500/15 via-fuchsia-500/15 to-pink-500/15 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-violet-600 dark:text-violet-300"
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
                  <rect width="18" height="12" x="3" y="8" rx="2" />
                  <path d="M7 12h10" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-slate-800 dark:text-slate-100 mb-1 text-sm">
                  Public Jobs Page
                </h4>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                  View listings as users
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
