import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createJob, fetchJobById, updateJob } from "../../services/job";

const JobForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    requirements: [],
    responsibilities: [],
    isActive: true,
  });

  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [newRequirement, setNewRequirement] = useState("");
  const [newResponsibility, setNewResponsibility] = useState("");

  useEffect(() => {
    const loadJob = async () => {
      if (isEditMode) {
        try {
          const job = await fetchJobById(id);
          setFormData({
            title: job.title,
            company: job.company,
            location: job.location,
            description: job.description,
            requirements: job.requirements || [],
            responsibilities: job.responsibilities || [],
            isActive: job.isActive,
          });
        } catch (err) {
          console.error("Error fetching job:", err);
          setError("Failed to load job data. Please try again.");
        } finally {
          setLoading(false);
        }
      }
    };

    loadJob();
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const addRequirement = () => {
    if (newRequirement.trim()) {
      setFormData((prev) => ({
        ...prev,
        requirements: [...prev.requirements, newRequirement.trim()],
      }));
      setNewRequirement("");
    }
  };

  const removeRequirement = (index) => {
    setFormData((prev) => ({
      ...prev,
      requirements: prev.requirements.filter((_, i) => i !== index),
    }));
  };

  const addResponsibility = () => {
    if (newResponsibility.trim()) {
      setFormData((prev) => ({
        ...prev,
        responsibilities: [...prev.responsibilities, newResponsibility.trim()],
      }));
      setNewResponsibility("");
    }
  };

  const removeResponsibility = (index) => {
    setFormData((prev) => ({
      ...prev,
      responsibilities: prev.responsibilities.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.title || !formData.company || !formData.description) {
      setError("Please fill out all required fields");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      if (isEditMode) {
        await updateJob(id, formData);
      } else {
        await createJob(formData);
      }

      navigate("/jobs", {
        state: {
          message: isEditMode
            ? "Job updated successfully"
            : "Job created successfully",
        },
      });
    } catch (err) {
      console.error("Error saving job:", err);
      setError(err.message || "Failed to save job. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="relative px-6 py-12 md:py-16 max-w-5xl mx-auto">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 via-fuchsia-500/5 to-transparent pointer-events-none" />
      <div className="relative rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/90 dark:bg-slate-900/70 backdrop-blur-xl shadow-lg shadow-indigo-500/5 dark:shadow-black/40 p-8">
        <div className="flex items-start justify-between flex-wrap gap-4 mb-8">
          <h1 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
            {isEditMode ? "Edit Job" : "Create New Job"}
          </h1>
          {isEditMode && (
            <span
              className={`text-xs px-3 py-1.5 rounded-full font-medium tracking-wide ${
                formData.isActive
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                  : "bg-slate-200 text-slate-700 dark:bg-slate-700/60 dark:text-slate-300"
              }`}
            >
              {formData.isActive ? "Active" : "Inactive"}
            </span>
          )}
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-red-300/60 dark:border-red-500/40 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 px-4 py-3 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="title"
                  className="block text-[11px] uppercase tracking-wide font-medium text-slate-500 dark:text-slate-400 mb-1"
                >
                  Job Title *
                </label>
                <input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50"
                />
              </div>
              <div>
                <label
                  htmlFor="company"
                  className="block text-[11px] uppercase tracking-wide font-medium text-slate-500 dark:text-slate-400 mb-1"
                >
                  Company *
                </label>
                <input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50"
                />
              </div>
              <div>
                <label
                  htmlFor="location"
                  className="block text-[11px] uppercase tracking-wide font-medium text-slate-500 dark:text-slate-400 mb-1"
                >
                  Location
                </label>
                <input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="description"
                className="block text-[11px] uppercase tracking-wide font-medium text-slate-500 dark:text-slate-400 mb-1"
              >
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="9"
                required
                className="w-full resize-none px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50"
              />
            </div>
          </div>

          {/* Requirements */}
          <div className="space-y-3">
            <label className="block text-[11px] uppercase tracking-wide font-medium text-slate-500 dark:text-slate-400">
              Requirements
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newRequirement}
                onChange={(e) => setNewRequirement(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addRequirement();
                  }
                }}
                placeholder="Add a requirement and press Enter"
                className="flex-grow px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40"
              />
              <button
                type="button"
                onClick={addRequirement}
                className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium shadow-sm hover:shadow-md transition disabled:opacity-50"
              >
                Add
              </button>
            </div>
            {formData.requirements.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.requirements.map((req, i) => (
                  <span
                    key={i}
                    className="group inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300 text-xs font-medium"
                  >
                    {req}
                    <button
                      type="button"
                      onClick={() => removeRequirement(i)}
                      className="ml-1 text-indigo-600 hover:text-fuchsia-600 dark:text-indigo-300 dark:hover:text-fuchsia-300 transition"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Responsibilities */}
          <div className="space-y-3">
            <label className="block text-[11px] uppercase tracking-wide font-medium text-slate-500 dark:text-slate-400">
              Responsibilities
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newResponsibility}
                onChange={(e) => setNewResponsibility(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addResponsibility();
                  }
                }}
                placeholder="Add a responsibility and press Enter"
                className="flex-grow px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/40"
              />
              <button
                type="button"
                onClick={addResponsibility}
                className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium shadow-sm hover:shadow-md transition disabled:opacity-50"
              >
                Add
              </button>
            </div>
            {formData.responsibilities.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.responsibilities.map((resp, i) => (
                  <span
                    key={i}
                    className="group inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300 text-xs font-medium"
                  >
                    {resp}
                    <button
                      type="button"
                      onClick={() => removeResponsibility(i)}
                      className="ml-1 text-violet-600 hover:text-fuchsia-600 dark:text-violet-300 dark:hover:text-fuchsia-300 transition"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {isEditMode && (
            <div className="pt-2">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500/40"
                />
                <span className="text-sm text-slate-600 dark:text-slate-300">
                  Active Job Listing
                </span>
              </label>
            </div>
          )}

          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={() => navigate("/jobs")}
              className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/70 dark:bg-slate-800/60 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700/60 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white text-sm font-medium shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900 transition"
            >
              {submitting && (
                <svg
                  className="w-4 h-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 4v4m0 8v4m8-8h-4M8 12H4m11.314-6.314l-2.829 2.829m0 6.97l2.829 2.828M6.343 6.343l2.829 2.829m0 6.97-2.829 2.828"
                  />
                </svg>
              )}
              {submitting
                ? "Saving..."
                : isEditMode
                ? "Update Job"
                : "Create Job"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobForm;
