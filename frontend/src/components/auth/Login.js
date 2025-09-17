import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, loading, error } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    try {
      await login(email, password);
    } catch (err) {
      // Error is handled in the AuthContext
      console.error("Login error:", err);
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
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
              Welcome Back
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Sign in to your account
            </p>
          </div>

          {error && (
            <div className="bg-red-100/80 dark:bg-red-500/10 border-l-4 border-red-500 text-red-700 dark:text-red-300 p-4 mb-6 rounded">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-red-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1"
              >
                Email Address
              </label>
              <div className="relative group">
                <input
                  type="email"
                  id="email"
                  className="peer pl-11 pr-3 py-3 w-full rounded-md shadow-sm placeholder-slate-400 bg-white/70 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500/60 dark:focus:ring-indigo-400/50 dark:focus:border-indigo-400/50 transition"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 peer-focus:text-indigo-500 dark:peer-focus:text-indigo-300 transition">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16 12a4 4 0 10-8 0 4 4 0 008 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 2C6.477 2 2 6.037 2 11c0 2.387 1.043 4.554 2.766 6.164.42.39.682.922.7 1.49l.013.867a2 2 0 002.733 1.824l1.09-.436a4 4 0 012.898 0l1.09.436a2 2 0 002.733-1.824l.012-.867a2.4 2.4 0 01.701-1.49C20.957 15.554 22 13.387 22 11c0-4.963-4.477-9-10-9z"
                    />
                  </svg>
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  Password
                </label>
                <a
                  href="#forgot-password"
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition"
                >
                  Forgot?
                </a>
              </div>
              <div className="relative group">
                <input
                  type="password"
                  id="password"
                  className="peer pl-11 pr-11 py-3 w-full rounded-md shadow-sm placeholder-slate-400 bg-white/70 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500/60 dark:focus:ring-indigo-400/50 dark:focus:border-indigo-400/50 transition"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 peer-focus:text-indigo-500 dark:peer-focus:text-indigo-300 transition">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 15a3 3 0 100-6 3 3 0 000 6z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                </span>
                {/* Placeholder toggle icon (non-functional for now) */}
                <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 peer-focus:text-indigo-500 dark:peer-focus:text-indigo-300 cursor-pointer">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.97 9.97 0 012.534-4.568m3.164-2.38A9.956 9.956 0 0112 5c4.477 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.043 5.197M15 12a3 3 0 00-3-3m0 0a2.99 2.99 0 00-1.524.414M12 9v1m0 4a3 3 0 003-3m-3 3a2.99 2.99 0 01-1.524-.414M3 3l18 18"
                    />
                  </svg>
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none text-slate-600 dark:text-slate-400">
                <input
                  type="checkbox"
                  className="h-3.5 w-3.5 rounded border-slate-300 dark:border-slate-600 text-indigo-600 focus:ring-indigo-500/50"
                />
                Remember me
              </label>
              <span className="text-slate-500 dark:text-slate-500">
                Secure login
              </span>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center gap-2 py-3 px-4 rounded-md shadow-sm text-white bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 hover:shadow-lg hover:shadow-fuchsia-500/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-900 transition font-medium"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center">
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
                    Logging in...
                  </span>
                ) : (
                  "Log In"
                )}
              </button>
            </div>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-300 dark:border-slate-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 rounded-md bg-white/90 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400">
                  Don't have an account?
                </span>
              </div>
            </div>
            <div className="mt-6">
              <Link
                to="/register"
                className="w-full flex justify-center py-3 px-4 rounded-md shadow-sm bg-white/70 dark:bg-slate-800/70 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700/70 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-slate-900 transition font-medium"
              >
                Create New Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
