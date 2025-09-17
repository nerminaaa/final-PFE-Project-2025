import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

const Navbar = () => {
  const { currentUser, logout, isAdmin } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "dark";
    }
    return "dark";
  });
  const [scrolled, setScrolled] = useState(false);

  // Apply theme class to html root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Scroll elevation effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const toggleAdminMenu = () => {
    setAdminMenuOpen(!adminMenuOpen);
  };

  return (
    <nav
      className={[
        "sticky top-0 left-0 right-0 z-40 transition-all duration-300",
        "backdrop-blur-lg",
        scrolled ? "shadow-lg shadow-indigo-950/30" : "shadow-none",
        "bg-white/70 dark:bg-[#070910]/60 border-b border-white/20 dark:border-white/10",
        "supports-[backdrop-filter]:bg-white/55 supports-[backdrop-filter]:dark:bg-[#070910]/50",
      ].join(" ")}
      aria-label="Main Navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <Link to="/" className="group flex items-center gap-2">
              <div className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 via-violet-500 to-fuchsia-500 shadow ring-1 ring-white/20 overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.5),transparent)]" />
                <span className="text-xs font-semibold tracking-wide text-white select-none">
                  CV
                </span>
              </div>
              <span className="text-lg font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 dark:from-indigo-300 dark:via-violet-300 dark:to-fuchsia-300">
                Ranking
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link
              to="/jobs"
              className="relative text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition"
            >
              Jobs
              <span className="absolute left-0 -bottom-1 h-px w-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 group-hover:w-full transition-all" />
            </Link>

            {currentUser ? (
              <>
                {isAdmin ? (
                  <div className="relative group">
                    <button
                      onClick={toggleAdminMenu}
                      className="flex items-center gap-1 px-3 py-2 rounded-lg text-indigo-100 bg-indigo-600/80 hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 transition"
                    >
                      <span className="flex items-center">
                        <svg
                          className="w-4 h-4 mr-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                          ></path>
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          ></path>
                        </svg>
                        Admin
                      </span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d={adminMenuOpen ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"}
                        ></path>
                      </svg>
                    </button>

                    {/* Admin Dropdown Menu */}
                    {adminMenuOpen && (
                      <div className="absolute right-0 mt-3 w-56 rounded-xl overflow-hidden border border-slate-200/70 dark:border-white/10 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl shadow-xl shadow-indigo-950/20 py-2 z-50 animate-[fadeIn_.18s_ease]">
                        <Link
                          to="/admin/dashboard"
                          className="flex items-center gap-2 px-5 py-2.5 text-slate-700 dark:text-slate-200 hover:bg-indigo-50/70 dark:hover:bg-indigo-500/10 transition"
                          onClick={() => setAdminMenuOpen(false)}
                        >
                          <span className="flex items-center">
                            <svg
                              className="w-4 h-4 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                              ></path>
                            </svg>
                            Dashboard
                          </span>
                        </Link>
                        <Link
                          to="/admin/jobs/create"
                          className="flex items-center gap-2 px-5 py-2.5 text-slate-700 dark:text-slate-200 hover:bg-indigo-50/70 dark:hover:bg-indigo-500/10 transition"
                          onClick={() => setAdminMenuOpen(false)}
                        >
                          <span className="flex items-center">
                            <svg
                              className="w-4 h-4 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                              ></path>
                            </svg>
                            Post New Job
                          </span>
                        </Link>
                        <Link
                          to="/jobs"
                          className="flex items-center gap-2 px-5 py-2.5 text-slate-700 dark:text-slate-200 hover:bg-indigo-50/70 dark:hover:bg-indigo-500/10 transition"
                          onClick={() => setAdminMenuOpen(false)}
                        >
                          <span className="flex items-center">
                            <svg
                              className="w-4 h-4 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                              ></path>
                            </svg>
                            View All Jobs
                          </span>
                        </Link>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <Link
                      to="/recommendations"
                      className="relative text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                    >
                      Recommendations
                    </Link>
                    <Link
                      to="/profile/cv"
                      className="relative text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                    >
                      My CV
                    </Link>
                  </>
                )}
                <Link
                  to="/profile"
                  className="relative text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Profile
                </Link>
                <div className="flex items-center gap-2">
                  {/* Theme Toggle */}
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    className="relative group w-10 h-10 rounded-full border border-slate-300/60 dark:border-white/10 bg-white/70 dark:bg-slate-800/70 backdrop-blur flex items-center justify-center text-slate-600 dark:text-slate-300 shadow-sm hover:shadow-md hover:border-indigo-400/60 hover:text-indigo-500 dark:hover:text-indigo-300 transition"
                  >
                    {theme === "dark" ? (
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                      </svg>
                    ) : (
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414L15.657 7.05A1 1 0 0114.243 5.636l1.414-1.414a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.464 5.05L5.757 4.343a1 1 0 10-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM5 11a1 1 0 100-2H4a1 1 0 000 2h1z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                    <span className="absolute -bottom-8 px-2 py-1 rounded text-[10px] font-medium tracking-wide bg-slate-800 text-white opacity-0 group-hover:opacity-100 pointer-events-none transition dark:bg-white dark:text-slate-900">
                      {theme === "dark" ? "Dark" : "Light"} Mode
                    </span>
                  </button>
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white font-medium shadow hover:shadow-fuchsia-600/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 transition"
                  >
                    <span>Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="relative text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white font-medium shadow hover:shadow-fuchsia-600/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500 transition"
                >
                  Register
                </Link>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="ml-1 w-10 h-10 rounded-full border border-slate-300/60 dark:border-white/10 bg-white/70 dark:bg-slate-800/70 backdrop-blur flex items-center justify-center text-slate-600 dark:text-slate-300 shadow-sm hover:shadow-md hover:border-indigo-400/60 hover:text-indigo-500 dark:hover:text-indigo-300 transition"
                >
                  {theme === "dark" ? (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                    </svg>
                  ) : (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414L15.657 7.05A1 1 0 0114.243 5.636l1.414-1.414a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.464 5.05L5.757 4.343a1 1 0 10-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM5 11a1 1 0 100-2H4a1 1 0 000 2h1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="w-10 h-10 rounded-full border border-slate-300/60 dark:border-white/10 bg-white/70 dark:bg-slate-800/70 backdrop-blur flex items-center justify-center text-slate-600 dark:text-slate-300 shadow-sm hover:shadow-md hover:border-indigo-400/60 hover:text-indigo-500 dark:hover:text-indigo-300 transition"
            >
              {theme === "dark" ? (
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              ) : (
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414L15.657 7.05A1 1 0 0114.243 5.636l1.414-1.414a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.464 5.05L5.757 4.343a1 1 0 10-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM5 11a1 1 0 100-2H4a1 1 0 000 2h1z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
            <button
              onClick={toggleMobileMenu}
              className="text-slate-700 dark:text-slate-200 focus:outline-none"
            >
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 1 1 1.414 1.414l-4.828 4.829 4.828 4.828z"
                  />
                ) : (
                  <path
                    fillRule="evenodd"
                    d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-2 pb-6 border-t border-slate-300/40 dark:border-white/10 backdrop-blur-xl bg-white/80 dark:bg-slate-900/80">
            <div className="flex flex-col space-y-2 py-4 text-sm font-medium">
              <Link
                to="/jobs"
                className="px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Jobs
              </Link>

              {currentUser ? (
                <>
                  {isAdmin ? (
                    <>
                      <div className="py-2 px-4 bg-indigo-700 rounded font-medium mb-1">
                        Admin Panel
                      </div>
                      <Link
                        to="/admin/dashboard"
                        className="px-6 py-2 rounded-lg flex items-center gap-2 text-slate-600 dark:text-slate-200 hover:bg-indigo-500/10 hover:text-indigo-400 transition"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                          ></path>
                        </svg>
                        Dashboard
                      </Link>
                      <Link
                        to="/admin/jobs/create"
                        className="px-6 py-2 rounded-lg flex items-center gap-2 text-slate-600 dark:text-slate-200 hover:bg-indigo-500/10 hover:text-indigo-400 transition"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <svg
                          className="w-4 h-4 mr-2"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                          ></path>
                        </svg>
                        Post New Job
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/recommendations"
                        className="px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        Recommendations
                      </Link>
                      <Link
                        to="/profile/cv"
                        className="px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        My CV
                      </Link>
                    </>
                  )}
                  <Link
                    to="/profile"
                    className="px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Profile
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="text-left px-4 py-2 rounded-lg text-white bg-gradient-to-r from-indigo-500 to-fuchsia-500 hover:shadow-md transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-4 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-indigo-500/10 hover:text-indigo-600 dark:hover:text-indigo-300 transition"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-2 rounded-lg text-white bg-gradient-to-r from-indigo-500 to-fuchsia-500 hover:shadow-md transition"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
