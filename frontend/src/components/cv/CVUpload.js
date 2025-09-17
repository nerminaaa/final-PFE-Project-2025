import React, { useState, useEffect, useCallback } from "react";
import { uploadCV, getUserCV, deleteCV } from "../../services/cv";

const CVUpload = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [currentCV, setCurrentCV] = useState(null);

  useEffect(() => {
    const fetchCV = async () => {
      try {
        setLoading(true);
        const cv = await getUserCV();
        setCurrentCV(cv);
      } catch (err) {
        if (err.message !== "No CV found") {
          console.error("Error fetching CV:", err);
          setError("Failed to load your CV data. Please try again later.");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchCV();
  }, []);

  const validateAndSet = (selectedFile) => {
    if (!selectedFile) return;
    if (selectedFile.type !== "application/pdf") {
      setError("Only PDF files are allowed");
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File size must be < 10MB");
      return;
    }
    setFile(selectedFile);
    setError(null);
    setSuccess(null);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSet(e.target.files[0]);
    }
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDrag(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSet(e.dataTransfer.files[0]);
    }
  }, []);

  const [drag, setDrag] = useState(false);
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDrag(true);
    if (e.type === "dragleave") setDrag(false);
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setError("Please select a file to upload");
      return;
    }

    try {
      setUploading(true);
      setError(null);

      const result = await uploadCV(file);

      setSuccess("CV uploaded successfully!");
      setCurrentCV(result.cv);
      setFile(null);
      // Reset file input
      document.getElementById("cv-upload").value = "";
    } catch (err) {
      console.error("Error uploading CV:", err);
      setError(err.message || "Failed to upload CV. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete your CV?")) {
      return;
    }

    try {
      setLoading(true);
      await deleteCV();
      setCurrentCV(null);
      setSuccess("CV deleted successfully");
    } catch (err) {
      console.error("Error deleting CV:", err);
      setError(err.message || "Failed to delete CV. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="h-12 w-12 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative px-6 py-12 md:py-16 max-w-4xl mx-auto">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 via-fuchsia-500/5 to-transparent" />
      <div className="relative rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/90 dark:bg-slate-900/70 backdrop-blur-xl shadow-lg shadow-indigo-500/5 dark:shadow-black/40 p-8">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <h1 className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
            Upload Your CV
          </h1>
          {currentCV && (
            <span
              className={`text-xs px-3 py-1.5 rounded-full font-medium tracking-wide ${
                currentCV.processedAt
                  ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                  : "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
              }`}
            >
              {currentCV.processedAt ? "Processed" : "Processing"}
            </span>
          )}
        </div>

        {(error || success) && (
          <div className="space-y-3 mb-6">
            {error && (
              <div className="rounded-lg border border-red-300/60 dark:border-red-500/40 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 px-4 py-3 text-sm">
                {error}
              </div>
            )}
            {success && (
              <div className="rounded-lg border border-emerald-300/60 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 px-4 py-3 text-sm">
                {success}
              </div>
            )}
          </div>
        )}

        {currentCV && (
          <div className="mb-8 p-5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-slate-800/40">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  Current CV
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Filename:{" "}
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {currentCV.fileName}
                  </span>
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Uploaded: {new Date(currentCV.uploadDate).toLocaleString()}
                </p>
                {currentCV.processedAt && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Processed:{" "}
                    {new Date(currentCV.processedAt).toLocaleString()}
                  </p>
                )}
                {currentCV.skills && currentCV.skills.length > 0 && (
                  <div className="pt-2">
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                      Skills
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {currentCV.skills.slice(0, 18).map((skill, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300 text-[10px] font-medium tracking-wide"
                        >
                          {skill}
                        </span>
                      ))}
                      {currentCV.skills.length > 18 && (
                        <span className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-[10px] text-slate-700 dark:text-slate-300">
                          +{currentCV.skills.length - 18} more
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleDelete}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-red-300/70 dark:border-red-500/40 text-red-700 dark:text-red-300 text-xs font-medium hover:bg-red-50 dark:hover:bg-red-500/10 transition"
                >
                  Delete
                </button>
                <button
                  onClick={() => document.getElementById("cv-upload").click()}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium shadow-sm hover:shadow-md transition"
                >
                  New Version
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Drag & Drop Zone */}
        <form onSubmit={handleUpload} className="space-y-6">
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`relative rounded-2xl border-2 border-dashed p-10 text-center transition group cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900 select-none ${
              drag
                ? "border-indigo-400 bg-indigo-50/70 dark:border-indigo-400 dark:bg-indigo-500/10"
                : "border-slate-300 dark:border-slate-600 bg-slate-50/60 dark:bg-slate-800/40"
            }`}
            onClick={() => document.getElementById("cv-upload").click()}
            tabIndex={0}
          >
            <input
              id="cv-upload"
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={handleFileChange}
              disabled={uploading}
            />
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 opacity-90 group-hover:opacity-100 shadow-lg shadow-indigo-500/30 flex items-center justify-center text-white">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 16V4m0 0l4 4m-4-4L8 8"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2"
                    />
                  </svg>
                </div>
                {file && (
                  <span className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-emerald-500 text-white text-[10px] flex items-center justify-center font-semibold shadow">
                    ✓
                  </span>
                )}
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  {file
                    ? file.name
                    : drag
                    ? "Drop to upload"
                    : "Drag & drop your CV or click to browse"}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  PDF only • Max 10MB
                </p>
              </div>
              {file && (
                <div className="w-full max-w-xs h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className={`h-full ${
                      uploading
                        ? "animate-pulse bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500"
                        : "bg-emerald-500"
                    } transition-all`}
                    style={{ width: uploading ? "90%" : "100%" }}
                  />
                </div>
              )}
            </div>
          </div>

          {file && !uploading && (
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 bg-slate-100/70 dark:bg-slate-800/50 px-4 py-2 rounded-lg">
              <span>{(file.size / 1024 / 1024).toFixed(2)} MB selected</span>
              <button
                type="button"
                onClick={() => setFile(null)}
                className="text-red-500 hover:text-red-400 font-medium"
              >
                Remove
              </button>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={!file || uploading}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white text-sm font-medium shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900 transition"
            >
              {uploading && (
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
              {uploading
                ? "Uploading..."
                : currentCV
                ? "Upload New Version"
                : "Upload CV"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CVUpload;
