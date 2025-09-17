// src/components/user/Profile.js
import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import CVUpload from "./CVUpload";

const Profile = () => {
  const { currentUser } = useContext(AuthContext);
  const [cv, setCv] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserCV = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("/api/v1/cv/my-cv", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.status === 404) {
          setCv(null);
          return;
        }
        if (!response.ok) return;
        const data = await response.json();
        setCv(data.cv);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching CV:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserCV();
  }, []);

  const handleCVUpload = (newCV) => {
    setCv(newCV);
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="text-sm text-slate-600 dark:text-slate-400 animate-pulse">
          Loading profile...
        </div>
      </div>
    );
  }

  return (
    <div className="relative px-6 py-12 md:py-16 max-w-5xl mx-auto">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-500/5 via-fuchsia-500/5 to-transparent pointer-events-none" />
      <div className="flex flex-col gap-10">
        <div className="relative rounded-2xl border border-slate-200/70 dark:border-white/10 bg-white/90 dark:bg-slate-900/70 backdrop-blur-xl shadow-lg shadow-indigo-500/5 dark:shadow-black/40 p-8">
          <div className="flex flex-col md:flex-row md:items-start gap-8">
            {/* Avatar */}
            <div className="flex flex-col items-center md:w-52">
              <div className="relative">
                <div className="p-[3px] rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500">
                  <div className="h-32 w-32 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                    {currentUser.profile_picture ? (
                      <img
                        src={currentUser.profile_picture}
                        alt={currentUser.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-4xl font-semibold text-slate-400 dark:text-slate-500">
                        {currentUser.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="mt-4 text-xs px-3 py-1.5 rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300 tracking-wide font-medium">
                {currentUser.role === "ADMIN" ? "Administrator" : "User"}
              </div>
            </div>
            {/* Info */}
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl md:text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-700 to-slate-500 dark:from-white dark:via-slate-200 dark:to-slate-400">
                Profile Overview
              </h1>
              {error && (
                <div className="mb-6 rounded-lg border border-red-300/60 dark:border-red-500/40 bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-300 px-4 py-3 text-sm">
                  {error}
                </div>
              )}
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  {
                    label: "Full Name",
                    value: currentUser.name,
                  },
                  {
                    label: "Email",
                    value: currentUser.email,
                  },
                  {
                    label: "Account Type",
                    value: currentUser.role === "ADMIN" ? "Admin" : "User",
                  },
                  {
                    label: "User ID",
                    value: currentUser.id?.slice(0, 8) + "…",
                  },
                ].map((field) => (
                  <div key={field.label} className="group">
                    <div className="text-[11px] uppercase tracking-wide font-medium text-slate-500 dark:text-slate-400 mb-1">
                      {field.label}
                    </div>
                    <div className="px-3 py-2 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-slate-800/50 text-sm text-slate-700 dark:text-slate-200 flex items-center justify-between">
                      <span className="truncate">{field.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
