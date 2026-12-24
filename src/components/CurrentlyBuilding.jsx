import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, ArrowUpRight, ExternalLink, Github, GitCommitHorizontal, Radar } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { profile } from "../data/profile";

const DAY_MS = 86_400_000;

const getAgeInDays = (dateString) => {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return null;
  return Math.max(0, Math.floor((Date.now() - date.getTime()) / DAY_MS));
};

const formatRelativeDate = (dateString, isId) => {
  const diffDays = getAgeInDays(dateString);
  if (diffDays === null) return null;
  const date = new Date(dateString);

  if (isId) {
    if (diffDays === 0) return "hari ini";
    if (diffDays === 1) return "kemarin";
    if (diffDays < 7) return `${diffDays} hari lalu`;
    const diffWeeks = Math.floor(diffDays / 7);
    if (diffWeeks < 5) return `${diffWeeks} minggu lalu`;
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: date.getFullYear() === new Date().getFullYear() ? undefined : "numeric",
    }).format(date);
  }

  if (diffDays === 0) return "today";
  if (diffDays === 1) return "yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  const diffWeeks = Math.floor(diffDays / 7);
  if (diffWeeks < 5) return `${diffWeeks} week${diffWeeks === 1 ? "" : "s"} ago`;
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: date.getFullYear() === new Date().getFullYear() ? undefined : "numeric",
    day: "numeric",
  }).format(date);
};

const getAutoStatus = (pushedAt, isId, activityState) => {
  const days = getAgeInDays(pushedAt);

  if (days === null && activityState !== "loading") {
    return {
      key: "unavailable",
      label: isId ? "Status tidak tersedia" : "Status unavailable",
      active: false,
      badge: "border-white/15 bg-white/5 text-slate-300",
    };
  }

  if (days === null) {
    return {
      key: "syncing",
      label: isId ? "Mengecek aktivitas" : "Checking activity",
      active: false,
      badge: "border-white/15 bg-white/5 text-slate-300",
    };
  }

  if (days <= 7) {
    return {
      key: "active",
      label: isId ? "Aktif sekarang" : "Active now",
      active: true,
      badge: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    };
  }

  if (days <= 30) {
    return {
      key: "recent",
      label: isId ? "Baru diperbarui" : "Recently updated",
      active: false,
      badge: "border-indigo-400/30 bg-indigo-400/10 text-indigo-300",
    };
  }

  return {
    key: "stable",
    label: isId ? "Stabil" : "Stable",
    active: false,
    badge: "border-slate-400/25 bg-slate-400/10 text-slate-300",
  };
};

const TRACKED_REPOS = ["Porto_Gilar", "college-command-center", "ap-tools"];
const CACHE_KEY = "porto-github-activity";
const CACHE_TTL_MS = 10 * 60 * 1000;
let inFlightRequest = null;

const readCachedActivity = () => {
  try {
    const cached = JSON.parse(window.sessionStorage.getItem(CACHE_KEY) || "null");
    if (cached && Date.now() - cached.savedAt < CACHE_TTL_MS) return cached.activity;
  } catch {
    // sessionStorage unavailable or corrupted; fall through to network.
  }
  return null;
};

const fetchRepoActivity = () => {
  if (inFlightRequest) return inFlightRequest;

  inFlightRequest = fetch(
    `https://api.github.com/users/${profile.githubUsername}/repos?sort=pushed&per_page=100`,
    {
      headers: { Accept: "application/vnd.github+json" },
    },
  )
    .then((response) => {
      if (!response.ok) throw new Error(`GitHub request failed: ${response.status}`);
      return response.json();
    })
    .then((repos) => {
      const activity = Object.fromEntries(
        repos
          .filter((repo) => TRACKED_REPOS.includes(repo.name))
          .map((repo) => [repo.name, { pushedAt: repo.pushed_at, language: repo.language }]),
      );
      try {
        window.sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), activity }));
      } catch {
        // Ignore storage quota / privacy-mode errors.
      }
      return activity;
    })
    .finally(() => {
      inFlightRequest = null;
    });

  return inFlightRequest;
};

const CurrentlyBuilding = () => {
  const { isId } = useLanguage();
  const [repoActivity, setRepoActivity] = useState(() => readCachedActivity() || {});
  const [activityState, setActivityState] = useState(() =>
    readCachedActivity() ? "ready" : "loading",
  );

  const builds = useMemo(
    () => [
      {
        repo: "Porto_Gilar",
        title: "Portfolio Evolution",
        description: isId
          ? "Mengembangkan portfolio ini menjadi produk yang lebih kuat untuk recruiter dan client melalui case study, responsive UX, analytics, bilingual content, dan jalur konversi yang lebih jelas."
          : "Evolving this portfolio into a stronger recruiter and client-facing product through case studies, responsive UX, analytics, bilingual content, and clearer conversion paths.",
        focus: ["Case Studies", "Responsive UX", "Vercel Analytics"],
        repoUrl: `${profile.githubUrl}/Porto_Gilar`,
        liveUrl: null,
      },
      {
        repo: "college-command-center",
        title: "College Command Center",
        description: isId
          ? "Dashboard belajar pribadi untuk Universitas Terbuka dengan aktivitas Tuton, tracking mata kuliah, target, pengaturan tema, penyimpanan lokal, dan pengalaman PWA."
          : "A personal study dashboard for Universitas Terbuka with Tuton activity generation, course tracking, targets, theme controls, local persistence, and installable PWA behavior.",
        focus: ["React", "TypeScript", "PWA"],
        repoUrl: `${profile.githubUrl}/college-command-center`,
        liveUrl: "https://college-command-center-lar.vercel.app/",
      },
      {
        repo: "ap-tools",
        title: "Ditya Tools",
        description: isId
          ? "Kumpulan utility bebas iklan untuk kebutuhan sehari-hari, dibangun dengan antarmuka React modern dan workflow yang berfokus pada browser."
          : "An ad-free personal utility suite built around practical everyday tools, with a modern React interface and browser-first workflows.",
        focus: ["React", "TypeScript", "Utility Tools"],
        repoUrl: `${profile.githubUrl}/ap-tools`,
        liveUrl: "https://ditya-tools.vercel.app/",
      },
    ],
    [isId],
  );

  const copy = isId
    ? {
        label: "SEKARANG / BUILD LOG",
        titleA: "Yang sedang saya ",
        titleB: "bangun.",
        intro:
          "Status di bawah dihitung otomatis dari aktivitas push GitHub terbaru: aktif dalam 7 hari, baru diperbarui dalam 8 sampai 30 hari, dan stabil setelahnya.",
        active: "build aktif",
        activePlural: "build aktif",
        github: "GitHub",
        connected: "terhubung",
        syncing: "sinkronisasi",
        fallback: "tidak tersedia",
        updated: "GitHub diperbarui",
        checking: "Memeriksa aktivitas GitHub terbaru...",
        available: "Repository publik tersedia",
      }
    : {
        label: "NOW / BUILD LOG",
        titleA: "What I'm ",
        titleB: "building now.",
        intro:
          "Status is calculated automatically from recent GitHub pushes: active within 7 days, recently updated within 30 days, then stable.",
        active: "active build",
        activePlural: "active builds",
        github: "GitHub",
        connected: "connected",
        syncing: "syncing",
        fallback: "unavailable",
        updated: "GitHub updated",
        checking: "Checking latest GitHub activity...",
        available: "Public repository available",
      };

  useEffect(() => {
    if (readCachedActivity()) return undefined;
    let cancelled = false;

    fetchRepoActivity()
      .then((activity) => {
        if (cancelled) return;
        setRepoActivity(activity);
        setActivityState("ready");
      })
      .catch(() => {
        if (!cancelled) setActivityState("fallback");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const buildsWithStatus = useMemo(
    () =>
      builds.map((build) => ({
        ...build,
        status: getAutoStatus(repoActivity[build.repo]?.pushedAt, isId, activityState),
      })),
    [builds, repoActivity, isId, activityState],
  );

  const activeCount = useMemo(
    () => buildsWithStatus.filter((build) => build.status.active).length,
    [buildsWithStatus],
  );

  return (
    <div className="mt-20 md:mt-28 border-t border-white/10 pt-14 md:pt-20">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8 md:mb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
        >
          <div className="inline-flex items-center gap-2 text-emerald-300 font-mono text-xs md:text-sm tracking-wider mb-3">
            <Radar size={15} aria-hidden="true" /> {copy.label}
          </div>
          <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            {copy.titleA}
            <span className="text-indigo-400">{copy.titleB}</span>
          </h3>
          <p className="text-slate-300 mt-3 max-w-2xl text-sm md:text-base leading-relaxed">
            {copy.intro}
          </p>
        </motion.div>

        <div className="flex items-center gap-3 text-xs font-mono text-slate-300">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-2 text-emerald-300">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            {activeCount} {activeCount === 1 ? copy.active : copy.activePlural}
          </span>
          <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-slate-300">
            <Activity size={14} aria-hidden="true" /> {copy.github}{" "}
            {activityState === "ready"
              ? copy.connected
              : activityState === "loading"
                ? copy.syncing
                : copy.fallback}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-4 md:gap-5">
        {buildsWithStatus.map((build, index) => {
          const activity = repoActivity[build.repo];
          const updated = formatRelativeDate(activity?.pushedAt, isId);

          return (
            <motion.article
              key={build.repo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0f] p-5 md:p-6 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-400/35 hover:bg-[#101014]"
            >
              <div className="relative flex items-start justify-between gap-4 mb-5">
                <div>
                  <span
                    className={`inline-flex rounded-md border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${build.status.badge}`}
                  >
                    {build.status.label}
                  </span>
                  <h4 className="mt-3 text-xl md:text-2xl font-bold text-white">{build.title}</h4>
                </div>
                <Github
                  className="shrink-0 text-slate-400 transition-colors group-hover:text-indigo-300"
                  size={22}
                  aria-hidden="true"
                />
              </div>

              <p className="relative text-sm leading-relaxed text-slate-300 mb-6">
                {build.description}
              </p>
              <div className="relative flex flex-wrap gap-2 mb-6">
                {build.focus.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="relative mt-auto border-t border-white/10 pt-4">
                <div className="flex min-h-5 items-center gap-2 text-xs text-slate-400 mb-4">
                  <GitCommitHorizontal size={14} aria-hidden="true" />
                  {updated ? (
                    <span>
                      {copy.updated} {updated}
                    </span>
                  ) : activityState === "loading" ? (
                    <span>{copy.checking}</span>
                  ) : (
                    <span>{copy.available}</span>
                  )}
                  {activity?.language && (
                    <span className="ml-auto text-slate-400 font-mono">{activity.language}</span>
                  )}
                </div>

                <div className={`grid gap-2 ${build.liveUrl ? "grid-cols-2" : "grid-cols-1"}`}>
                  <a
                    href={build.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${build.title} GitHub`}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    GitHub <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  {build.liveUrl && (
                    <a
                      href={build.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${build.title} ${isId ? "Buka Live" : "Live"}`}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
                    >
                      {isId ? "Buka Live" : "Live"} <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
};

export default CurrentlyBuilding;
