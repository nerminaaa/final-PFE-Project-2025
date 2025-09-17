import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

/*
  Modern SaaS Landing Page for CV Ranking Platform
  Sections:
  1. Hero with animated gradient + spotlight cursor + stat badges
  2. Trusted by / logos placeholder row
  3. Problem -> Solution split section
  4. Feature grid with icons
  5. Workflow timeline
  6. Metrics / social proof
  7. Testimonial carousel (static auto-fade)
  8. Pricing teaser banner (link to signup)
  9. Final CTA footer band
*/

const features = [
  {
    title: "AI-Powered Parsing",
    desc: "Extracts skills, experience & education contextually using advanced NLP.",
    icon: () => (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
      </svg>
    ),
  },
  {
    title: "Semantic Ranking",
    desc: "Hybrid embeddings + reranking deliver relevance beyond keyword hits.",
    icon: () => (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 17l6-6 4 4 8-8"
        />
      </svg>
    ),
  },
  {
    title: "Bias Mitigation",
    desc: "Configurable scoring components keep decisions transparent & fair.",
    icon: () => (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="3" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.4 15A7.97 7.97 0 0020 12a8 8 0 10-8 8c1.05 0 2.06-.2 3-.57"
        />
      </svg>
    ),
  },
  {
    title: "Real-Time Insights",
    desc: "Live dashboards expose pipeline quality & candidate coverage gaps.",
    icon: () => (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 19h16M4 5h16M9 5v14M15 5v14"
        />
      </svg>
    ),
  },
  {
    title: "Explainable Scores",
    desc: "Drill into why a CV ranks higher with traceable component weights.",
    icon: () => (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11 11V7h2v4h-2zm0 4h2v2h-2v-2z"
        />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
  {
    title: "Secure & Compliant",
    desc: "Data isolation & audit trails built with privacy-by-design principles.",
    icon: () => (
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 12v4m0-8v.01M5 10a7 7 0 0114 0v4a7 7 0 11-14 0v-4z"
        />
      </svg>
    ),
  },
];

const testimonials = [
  {
    quote:
      "We cut CV screening time by 72% while surfacing candidates our recruiters previously missed.",
    author: "Head of Talent, FinTech Scaleup",
  },
  {
    quote:
      "The explainability layer gave our hiring managers confidence to adopt AI ranking across teams.",
    author: "Director of People Ops, SaaS Enterprise",
  },
  {
    quote:
      "Integration took a single afternoon. The semantic reranker is frighteningly good.",
    author: "Lead Engineer, HR Tech Partner",
  },
];

const metrics = [
  { label: "Screening Time Saved", value: "72%" },
  { label: "Avg. Precision Lift", value: "+41%" },
  { label: "Enterprise Uptime", value: "99.9%" },
  { label: "Data Encrypted", value: "End‑to‑End" },
];

const Home = () => {
  const heroRef = useRef(null);
  const carouselRef = useRef(null);
  const testimonialIndex = useRef(0);

  // Spotlight mouse effect
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const handle = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty("--spot-x", `${x}px`);
      el.style.setProperty("--spot-y", `${y}px`);
    };
    el.addEventListener("pointermove", handle);
    return () => el.removeEventListener("pointermove", handle);
  }, []);

  // Testimonial auto-fade
  useEffect(() => {
    const id = setInterval(() => {
      const container = carouselRef.current;
      if (!container) return;
      testimonialIndex.current =
        (testimonialIndex.current + 1) % testimonials.length;
      [...container.querySelectorAll("[data-testimonial]")].forEach(
        (node, i) => {
          node.style.opacity = i === testimonialIndex.current ? 1 : 0;
          node.style.transform =
            i === testimonialIndex.current
              ? "translateY(0px)"
              : "translateY(10px)";
        }
      );
    }, 4500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen overflow-hidden font-sans bg-slate-50 text-slate-800 dark:bg-[#070910] dark:text-slate-100 transition-colors duration-300">
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative pt-28 pb-32 px-6 md:px-12 lg:px-20 flex flex-col items-center text-center"
      >
        {/* Animated gradient backdrop */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/10 to-transparent animate-[pulse_10s_ease-in-out_infinite]" />
          <div
            className="absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(circle at var(--spot-x,50%) var(--spot-y,50%), rgba(120,119,198,0.35), transparent 55%)",
            }}
          />
          <div className="absolute -top-32 -left-32 w-[40rem] h-[40rem] bg-indigo-500/30 blur-[120px] rounded-full mix-blend-screen animate-[spin_50s_linear_infinite]" />
          <div className="absolute top-1/2 right-0 w-[35rem] h-[35rem] bg-fuchsia-500/20 blur-[120px] rounded-full mix-blend-screen animate-[spin_55s_linear_infinite_reverse]" />
        </div>

        <span className="px-4 py-1.5 rounded-full text-xs tracking-wide bg-indigo-50 border border-indigo-200 text-indigo-600 dark:bg-indigo-500/10 dark:border-indigo-400/30 dark:text-indigo-200 backdrop-blur mb-6">
          AI CV Intelligence Platform
        </span>
        <h1 className="text-4xl md:text-6xl font-semibold leading-tight bg-clip-text text-transparent bg-gradient-to-b from-slate-900 via-slate-700 to-slate-400 dark:from-white dark:via-slate-200 dark:to-slate-300/70 max-w-4xl">
          Rank CVs With Precision. Hire With Confidence.
        </h1>
        <p className="mt-6 text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
          Transform unstructured CV data into explainable, bias-aware rankings.
          Empower recruiters with semantic search, transparent scores &
          actionable talent insights.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Link
            to="/auth/register"
            className="group relative inline-flex items-center justify-center px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 text-white font-medium shadow-lg shadow-indigo-700/30 hover:shadow-fuchsia-600/30 transition-all"
          >
            <span className="relative z-10">Get Started Free</span>
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.4),transparent)] rounded-xl" />
          </Link>
          <Link
            to="/cv"
            className="px-8 py-3 rounded-xl border border-slate-300 text-slate-700 hover:text-slate-900 hover:border-slate-400 bg-white/70 hover:bg-white dark:border-slate-600 dark:text-slate-200 dark:hover:text-white dark:bg-slate-800/40 dark:hover:bg-slate-700/40 backdrop-blur transition"
          >
            Live Demo
          </Link>
        </div>
        {/* Stat badges */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm dark:border-white/10 dark:bg-slate-900/60 dark:backdrop-blur-xl dark:shadow-[0_0_0_1px_rgba(255,255,255,0.04)] group hover:shadow-md dark:hover:shadow-indigo-900/30 transition"
            >
              <div className="text-2xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-fuchsia-600 dark:from-indigo-300 dark:to-fuchsia-300">
                {m.value}
              </div>
              <div className="text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400 mt-1">
                {m.label}
              </div>
              <div className="absolute -bottom-6 -right-4 w-20 h-20 bg-indigo-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-70 transition" />
            </div>
          ))}
        </div>
      </section>

      {/* Problem / Solution Split */}
      <section className="relative px-6 md:px-12 lg:px-20 py-24">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_70%_20%,rgba(99,102,241,0.08),transparent_60%)]" />
        <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-slate-900 via-slate-700 to-slate-400 dark:from-white dark:via-slate-200 dark:to-slate-300/70">
              Traditional screening wastes time & misses talent.
            </h2>
            <ul className="space-y-4 text-slate-600 text-sm leading-relaxed dark:text-slate-300/90">
              <li className="flex gap-3">
                <span className="text-fuchsia-600 dark:text-fuchsia-400">
                  ✕
                </span>{" "}
                Keyword filters ignore context & seniority signals.
              </li>
              <li className="flex gap-3">
                <span className="text-fuchsia-600 dark:text-fuchsia-400">
                  ✕
                </span>{" "}
                Manual triage creates inconsistent scores.
              </li>
              <li className="flex gap-3">
                <span className="text-fuchsia-600 dark:text-fuchsia-400">
                  ✕
                </span>{" "}
                Hidden bias & black-box models erode trust.
              </li>
            </ul>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-indigo-600/20 via-transparent to-fuchsia-500/10 rounded-3xl blur-xl" />
            <div className="p-8 rounded-3xl border border-slate-200 bg-white/80 dark:border-white/10 dark:bg-[#0d1018]/80 backdrop-blur-xl shadow-2xl shadow-indigo-900/10 dark:shadow-indigo-900/40">
              <h3 className="text-xl font-medium mb-4 text-indigo-700 dark:text-indigo-300">
                Our Approach
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                We combine resilient parsing, embedding-based similarity, and
                reranking to produce explainable composite scores. Every rank is
                decomposable so hiring teams can trust adoption.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
                {[
                  "Hybrid Embeddings",
                  "Rerank Layer",
                  "Explainability",
                  "Bias Guardrails",
                  "Live Metrics",
                  "Fast Integration",
                ].map((tag) => (
                  <div
                    key={tag}
                    className="px-3 py-2 rounded-lg bg-gradient-to-br from-indigo-50 to-fuchsia-50 dark:from-indigo-500/10 dark:to-fuchsia-500/10 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 text-[11px] tracking-wide"
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="px-6 md:px-12 lg:px-20 py-24 border-t border-slate-200 dark:border-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl md:text-4xl font-semibold mb-4 bg-clip-text text-transparent bg-gradient-to-b from-slate-900 via-slate-700 to-slate-400 dark:from-white dark:via-slate-200 dark:to-slate-300/70">
            Purpose-Built For Modern Talent Teams
          </h2>
          <p className="text-center text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-16 text-sm md:text-base">
            Modular scoring architecture lets you adapt weighting for role,
            level & function while preserving comparable metrics.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f) => (
              <div
                key={f.title}
                className="group relative p-6 rounded-2xl border border-slate-200 bg-white hover:shadow-md dark:border-white/10 dark:bg-slate-900/60 dark:backdrop-blur-xl dark:hover:bg-slate-900/70 dark:hover:border-indigo-400/30 transition overflow-hidden"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300 mb-4 ring-1 ring-inset ring-indigo-200 dark:ring-indigo-400/30 group-hover:scale-110 group-hover:text-fuchsia-600 dark:group-hover:text-fuchsia-300 transition">
                  {f.icon()}
                </div>
                <h3 className="font-medium text-lg mb-2 text-slate-900 dark:text-white/90">
                  {f.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {f.desc}
                </p>
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-fuchsia-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-60 transition" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Timeline */}
      <section className="px-6 md:px-12 lg:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-3xl md:text-4xl font-semibold mb-14 bg-clip-text text-transparent bg-gradient-to-b from-slate-900 via-slate-700 to-slate-400 dark:from-white dark:via-slate-200 dark:to-slate-300/70">
            How It Works
          </h2>
          <div className="relative pl-4 md:pl-0">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-indigo-500/30 to-transparent" />
            <div className="space-y-14">
              {[
                {
                  step: 1,
                  title: "Ingest CVs",
                  text: "Bulk upload PDFs or stream from your ATS. Parsed with resilient models.",
                },
                {
                  step: 2,
                  title: "Enrich & Normalize",
                  text: "Standardizes skills, roles & seniority with ontology-backed mapping.",
                },
                {
                  step: 3,
                  title: "Semantic Scoring",
                  text: "Hybrid embeddings compute initial relevance vs. job profile.",
                },
                {
                  step: 4,
                  title: "Rerank & Explain",
                  text: "Reranker adjusts ordering; explanations expose feature contributions.",
                },
                {
                  step: 5,
                  title: "Decide & Iterate",
                  text: "Recruiters refine weighting, export shortlists & monitor precision.",
                },
              ].map((item, i) => (
                <div
                  key={item.step}
                  className="md:grid md:grid-cols-2 md:gap-12 items-start"
                >
                  <div
                    className={`relative mb-6 md:mb-0 ${
                      i % 2 === 1 ? "md:col-start-2" : ""
                    }`}
                  >
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-600 dark:bg-indigo-500/10 dark:border-indigo-400/30 dark:text-indigo-200 text-xs tracking-wide mb-4">
                      <span className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 flex items-center justify-center text-[11px] font-semibold text-white shadow shadow-indigo-900/40">
                        {item.step}
                      </span>
                      {item.title}
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-md">
                      {item.text}
                    </p>
                  </div>
                  <div className="hidden md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 md:px-12 lg:px-20 py-24 border-t border-slate-200 dark:border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-10 bg-clip-text text-transparent bg-gradient-to-b from-slate-900 via-slate-700 to-slate-400 dark:from-white dark:via-slate-200 dark:to-slate-300/70">
            Teams That Switched Saw Immediate Impact
          </h2>
          <div ref={carouselRef} className="relative h-44">
            {testimonials.map((t, i) => (
              <div
                key={i}
                data-testimonial
                style={{ opacity: i === 0 ? 1 : 0 }}
                className="absolute inset-0 transition-all duration-700 ease-out flex flex-col items-center justify-center px-4"
              >
                <p className="text-lg md:text-xl text-slate-700 dark:text-slate-200 font-light leading-relaxed max-w-2xl">
                  “{t.quote}”
                </p>
                <div className="mt-6 text-sm tracking-wide text-indigo-600 dark:text-indigo-300/90 font-medium">
                  {t.author}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="px-6 md:px-12 lg:px-20 py-20">
        <div className="relative max-w-5xl mx-auto p-10 md:p-14 rounded-3xl overflow-hidden border border-slate-200 bg-gradient-to-br from-indigo-50 via-indigo-50 to-fuchsia-50 backdrop-blur-xl dark:border-white/10 dark:from-indigo-600/20 dark:via-indigo-600/10 dark:to-fuchsia-600/10">
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_30%,rgba(0,0,0,0.05),transparent)] dark:bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.4),transparent)]" />
          <div className="relative md:items-center md:justify-between gap-10">
            <div className=" max-w-xl">
              <h3 className="text-2xl md:text-3xl font-semibold mb-4 text-slate-900 dark:text-white/90">
                Built for velocity, and easy access.
              </h3>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Find the right job fit faster with our AI-powered CV ranking.
                Start free, and scale with advanced controls as your talent
                workflow demands it.
              </p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <Link
                to="/auth/register"
                className="text-center *:px-8 py-3 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 shadow-sm hover:shadow-md transition dark:bg-white dark:text-slate-900 dark:hover:shadow-lg dark:hover:shadow-white/20"
              >
                Create Account
              </Link>
              <Link
                to="/auth/login"
                className="text-center px-8 py-3 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium transition dark:border-white/30 dark:text-white/90 dark:hover:bg-white/10 backdrop-blur"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 md:px-12 lg:px-20 pt-10 pb-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-6 bg-clip-text text-transparent bg-gradient-to-b from-slate-900 via-slate-700 to-slate-400 dark:from-white dark:via-slate-200 dark:to-slate-300/70">
            Ready To Elevate Hiring Accuracy?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Join teams replacing brittle keyword searches with truthful,
            explainable candidate ranking.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/auth/register"
              className="relative inline-flex items-center justify-center px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 text-white font-medium shadow-lg shadow-indigo-300/30 hover:shadow-fuchsia-400/30 transition-all dark:from-indigo-500 dark:via-violet-500 dark:to-fuchsia-500 dark:shadow-indigo-700/30 dark:hover:shadow-fuchsia-600/30"
            >
              Get Started
            </Link>
            <Link
              to="/cv"
              className="px-8 py-3 rounded-xl border border-slate-300 text-slate-700 hover:text-slate-900 hover:border-slate-400 bg-white/70 hover:bg-white dark:border-slate-600 dark:text-slate-200 dark:hover:text-white dark:bg-slate-800/40 dark:hover:bg-slate-700/40 backdrop-blur transition"
            >
              Explore Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
