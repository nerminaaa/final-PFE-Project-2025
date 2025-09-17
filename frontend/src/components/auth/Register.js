// src/components/auth/Register.js
import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [formError, setFormError] = useState("");
  const [role, setRole] = useState("USER");

  const { register, loading, error } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Form validation
    if (!name || !email || !password) {
      setFormError("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setFormError("Passwords do not match");
      return;
    }

    setFormError("");

    try {
      await register(name, email, password, role);
    } catch (err) {
      // Error is handled in the AuthContext
      console.error("Registration error:", err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 bg-gradient-to-br from-slate-100 via-white to-slate-100 dark:from-[#05070d] dark:via-[#070910] dark:to-[#0b1220] transition-colors duration-300">
      <div className="relative w-full max-w-md">
        <div
          className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-indigo-500/40 via-violet-500/30 to-fuchsia-500/40 blur opacity-40 dark:opacity-60"
          aria-hidden="true"
        />
        <div className="relative rounded-xl shadow-xl shadow-indigo-900/10 dark:shadow-black/40 border border-slate-200/60 dark:border-white/10 bg-white/90 dark:bg-slate-900/80 backdrop-blur-xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
            Create Account
          </h2>

          {(error || formError) && (
            <div className="bg-red-100/80 dark:bg-red-500/10 border border-red-400/70 dark:border-red-500/40 text-red-700 dark:text-red-300 px-4 py-3 rounded mb-4">
              {error || formError}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label
                htmlFor="name"
                className="block text-slate-700 dark:text-slate-300 mb-2"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-3 py-2 rounded-md bg-white/70 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-600 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 dark:focus:ring-indigo-400/50 focus:border-indigo-500/60 dark:focus:border-indigo-400/50 transition"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-slate-700 dark:text-slate-300 mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-3 py-2 rounded-md bg-white/70 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-600 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 dark:focus:ring-indigo-400/50 focus:border-indigo-500/60 dark:focus:border-indigo-400/50 transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="password"
                className="block text-slate-700 dark:text-slate-300 mb-2"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                className="w-full px-3 py-2 rounded-md bg-white/70 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-600 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 dark:focus:ring-indigo-400/50 focus:border-indigo-500/60 dark:focus:border-indigo-400/50 transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="confirmPassword"
                className="block text-slate-700 dark:text-slate-300 mb-2"
              >
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                className="w-full px-3 py-2 rounded-md bg-white/70 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-600 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 dark:focus:ring-indigo-400/50 focus:border-indigo-500/60 dark:focus:border-indigo-400/50 transition"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <div className="mb-6">
              <label className="block text-slate-700 dark:text-slate-300 mb-2">
                Account Type {role}
              </label>
              <div className="flex items-center">
                <input
                  type="radio"
                  id="recruiter"
                  name="accountType"
                  value="ADMIN"
                  className="mr-2"
                  onChange={(e) => setRole(e.target.value)}
                />
                <label
                  htmlFor="recruiter"
                  className="mr-4 text-slate-700 dark:text-slate-300"
                >
                  Recruiter
                </label>
                <input
                  type="radio"
                  id="jobSeeker"
                  name="accountType"
                  value="USER"
                  className="mr-2"
                  onChange={(e) => setRole(e.target.value)}
                />
                <label
                  htmlFor="jobSeeker"
                  className="text-slate-700 dark:text-slate-300"
                >
                  Searching for Jobs
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-md font-semibold text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 hover:shadow-lg hover:shadow-fuchsia-500/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-900 transition"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <div className="mt-4 text-center">
            <p>
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 underline decoration-indigo-400/60 dark:decoration-indigo-500/40 decoration-2 underline-offset-4 transition"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
        {/* end inner card */}
      </div>
      {/* end max-w wrapper */}
    </div>
  );
};

export default Register;
