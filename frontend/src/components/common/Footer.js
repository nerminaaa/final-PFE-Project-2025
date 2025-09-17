import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-auto border-t border-white/20 dark:border-white/10 bg-white/70 dark:bg-[#070910]/60 backdrop-blur-xl supports-[backdrop-filter]:bg-white/55 supports-[backdrop-filter]:dark:bg-[#070910]/50">
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-indigo-500/5 to-fuchsia-500/10 dark:via-indigo-400/5 dark:to-fuchsia-400/10" />
      <div className="relative max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-14">
          {/* Brand */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 flex items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-fuchsia-500 shadow ring-1 ring-white/30 overflow-hidden">
                <div className="absolute inset-0 opacity-0 md:group-hover:opacity-100 transition-opacity bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.5),transparent)]" />
                <span className="text-sm font-semibold tracking-wide text-white select-none">
                  CV
                </span>
              </div>
              <span className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
                Ranking Platform
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 max-w-md">
              Intelligent CV analysis and job matching to help teams hire faster
              and candidates showcase their strengths.
            </p>
            <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400 mt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 .5C5.648.5.5 5.648.5 12a11.5 11.5 0 008.012 10.93c.586.108.8-.254.8-.566 0-.28-.01-1.022-.016-2.005-3.257.708-3.943-1.57-3.943-1.57-.533-1.355-1.303-1.717-1.303-1.717-1.065-.728.08-.713.08-.713 1.178.083 1.797 1.21 1.797 1.21 1.048 1.796 2.752 1.277 3.424.977.106-.759.41-1.278.746-1.572-2.598-.295-5.333-1.3-5.333-5.784 0-1.278.457-2.322 1.206-3.142-.121-.296-.523-1.487.114-3.096 0 0 .984-.315 3.226 1.2a11.26 11.26 0 012.938-.395c.997.005 1.998.135 2.938.395 2.24-1.515 3.222-1.2 3.222-1.2.64 1.609.238 2.8.117 3.096.75.82 1.203 1.864 1.203 3.142 0 4.495-2.74 5.485-5.347 5.774.42.36.79 1.07.79 2.158 0 1.559-.014 2.816-.014 3.201 0 .315.21.68.806.564A11.503 11.503 0 0023.5 12c0-6.352-5.148-11.5-11.5-11.5z" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.22 4.22 0 001.85-2.33 8.39 8.39 0 01-2.67 1.02 4.19 4.19 0 00-7.13 3.82A11.9 11.9 0 013 5.16a4.18 4.18 0 001.3 5.59 4.17 4.17 0 01-1.9-.52v.05a4.19 4.19 0 003.36 4.11c-.46.13-.94.15-1.41.05a4.19 4.19 0 003.91 2.9A8.4 8.4 0 012 19.54a11.84 11.84 0 006.29 1.84c7.55 0 11.68-6.26 11.68-11.68 0-.18-.01-.35-.02-.53A8.33 8.33 0 0022.46 6z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M4.98 3.5a2.5 2.5 0 11-.02 5.001 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.71h.05c.53-.96 1.83-1.97 3.77-1.97 4.03 0 4.78 2.65 4.78 6.09V21h-4v-5.06c0-1.2-.02-2.74-1.67-2.74-1.67 0-1.93 1.3-1.93 2.65V21H9z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Product */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold tracking-wide uppercase text-slate-500 dark:text-slate-400">
              Product
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link
                  to="/jobs"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Job Listings
                </Link>
              </li>
              <li>
                <Link
                  to="/recommendations"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Recommendations
                </Link>
              </li>
              <li>
                <Link
                  to="/profile/cv"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Upload CV
                </Link>
              </li>
              <li>
                <Link
                  to="/profile"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold tracking-wide uppercase text-slate-500 dark:text-slate-400">
              Company
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href="#about"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#team"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Team
                </a>
              </li>
              <li>
                <a
                  href="#careers"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold tracking-wide uppercase text-slate-500 dark:text-slate-400">
              Legal
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href="#privacy"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#terms"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#security"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Security
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold tracking-wide uppercase text-slate-500 dark:text-slate-400">
              Resources
            </h4>
            <ul className="flex flex-col gap-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href="#guides"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Guides
                </a>
              </li>
              <li>
                <a
                  href="#blog"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#support"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Support
                </a>
              </li>
              <li>
                <a
                  href="#status"
                  className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Status
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-slate-200/60 dark:border-white/10 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-xs text-slate-500 dark:text-slate-400">
          <p>&copy; {year} CV Ranking Platform. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#privacy"
              className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
            >
              Privacy
            </a>
            <a
              href="#terms"
              className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
            >
              Terms
            </a>
            <a
              href="#cookies"
              className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
            >
              Cookies
            </a>
            <a
              href="#sitemap"
              className="hover:text-indigo-600 dark:hover:text-indigo-300 transition"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
