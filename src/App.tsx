/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "motion/react";
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileSearch,
  FileText,
  Layers,
  LayoutGrid,
  Menu,
  Moon,
  Rows3,
  Sun,
  X,
} from "lucide-react";
import {
  COURSE_MAP,
  PYQ_RECORDS,
  TERMS,
  TERM_MAP,
  TOTAL_AVAILABLE_PDFS,
  type CourseTrack,
  type ExamSlotKey,
  type TermSeason,
} from "./data/pyqData";
import { useTheme } from "./hooks/useTheme";
import { makePaperKey, useStudyProgress } from "./hooks/useStudyProgress";
import { Sidebar, type ActiveView } from "./components/Sidebar";
import { FilterBar, type ExamFilterValue } from "./components/FilterBar";
import { PapersTable } from "./components/PapersTable";
import { PapersCardGrid } from "./components/PapersCardGrid";
import { SubjectsDirectory } from "./components/SubjectsDirectory";
import { SavedView } from "./components/SavedView";
import { UpcomingView } from "./components/UpcomingView";

const ALL_SLOTS: ExamSlotKey[] = ["q1", "q2", "q3", "fn", "an"];

const QUICK_TERMS: { label: string; year: number | "all"; term: TermSeason | "all"; tag?: string }[] = [
  { label: "All Terms", year: "all", term: "all" },
  { label: "Sep 2026", year: 2026, term: "Sep", tag: "Updating" },
  { label: "May 2026", year: 2026, term: "May" },
  { label: "Jan 2026", year: 2026, term: "Jan" },
  { label: "Sep 2025", year: 2025, term: "Sep" },
  { label: "May 2025", year: 2025, term: "May" },
  { label: "Jan 2025", year: 2025, term: "Jan" },
];

const SNAPPY_SLIDE_SPRING = {
  type: "spring" as const,
  stiffness: 460,
  damping: 38,
  mass: 0.8,
};

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 768px)").matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isDesktop;
}

const LATEST_COMPLETED_TERM = TERMS.find((t) => !t.isUpcoming);

const VALID_VIEWS: ActiveView[] = ["papers", "subjects", "saved", "community", "contribute"];

const SEO_FAQS = [
  {
    q: "Where can I find IITM BS Diploma previous year question papers (PYQs)?",
    a: `PYQ Hub compiles ${TOTAL_AVAILABLE_PDFS} direct PDF links for IIT Madras BS Diploma previous year question papers across 16 terms from Sep 2021 to Sep 2026, organized by subject, year, term, and exam type with no login required.`,
  },
  {
    q: "Which IITM BS Diploma courses are covered on PYQ Hub?",
    a: "All 13 Diploma courses are included: MLF (CS2004), MLT (CS2007), MLP (CS2008), BDM (MS2001), Business Analytics (MS2002), Tools in Data Science (SE2002), Deep Learning & GenAI (DA2001), DBMS (CS2001), PDSA (CS2002), MAD I (CS2003), Java (CS2005), MAD II (CS2006), and System Commands (SE2001).",
  },
  {
    q: "Does PYQ Hub include Quiz 1, Quiz 2, and End-Term (FN & AN) papers?",
    a: "Yes. Every term includes Quiz 1, Quiz 2, End-Term Forenoon (FN), and End-Term Afternoon (AN) PDFs, plus Quiz 3 papers for Sep 2021. OPPE coding exams are excluded.",
  },
  {
    q: "Are 2025 and 2026 IITM BS Diploma question papers available?",
    a: "Yes. Full papers for Jan 2025, May 2025, Sep 2025, Jan 2026, and May 2026 are live, and Sep 2026 Quiz 1 and Quiz 2 PDFs are already published with remaining slots marked To be added.",
  },
];

function getInitialRouteState(): {
  view: ActiveView;
  year: number | "all";
  term: TermSeason | "all";
  subject: string;
} {
  const defaultState = {
    view: "papers" as ActiveView,
    year: (LATEST_COMPLETED_TERM?.year ?? "all") as number | "all",
    term: (LATEST_COMPLETED_TERM?.term ?? "all") as TermSeason | "all",
    subject: "all",
  };

  if (typeof window === "undefined") return defaultState;
  const params = new URLSearchParams(window.location.search);

  const viewParam = params.get("view") as ActiveView | null;
  if (viewParam && VALID_VIEWS.includes(viewParam) && viewParam !== "papers") {
    return { ...defaultState, view: viewParam };
  }

  const subjectParam = params.get("subject")?.toUpperCase();
  if (subjectParam && COURSE_MAP[subjectParam]) {
    return {
      view: "papers",
      year: "all",
      term: "all",
      subject: subjectParam,
    };
  }

  const termParam = params.get("term");
  if (termParam === "all") {
    return { view: "papers", year: "all", term: "all", subject: "all" };
  }
  if (termParam && TERM_MAP[termParam]) {
    const matched = TERM_MAP[termParam];
    return {
      view: "papers",
      year: matched.year,
      term: matched.term,
      subject: "all",
    };
  }

  return defaultState;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    bookmarks,
    solved,
    toggleBookmark,
    toggleSolved,
    clearBookmarks,
    clearSolved,
  } = useStudyProgress();

  const initialRoute = useMemo(() => getInitialRouteState(), []);

  const [activeView, setActiveView] = useState<ActiveView>(initialRoute.view);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [desktopDisplayMode, setDesktopDisplayMode] = useState<"table" | "cards">("cards");

  // Filters — open on URL deep-link if provided, else latest completed term (May 2026)
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState<number | "all">(initialRoute.year);
  const [selectedTerm, setSelectedTerm] = useState<TermSeason | "all">(initialRoute.term);
  const [selectedSubject, setSelectedSubject] = useState<string>(initialRoute.subject);
  const [selectedTrack, setSelectedTrack] = useState<"all" | CourseTrack>("all");
  const [selectedExam, setSelectedExam] = useState<ExamFilterValue>("all");
  const [hideNotOffered, setHideNotOffered] = useState(true);
  const [showUpdateTicker, setShowUpdateTicker] = useState<boolean>(true);

  const handleDismissTicker = () => {
    setShowUpdateTicker(false);
  };

  const handleOpenSep2026Update = () => {
    setActiveView("papers");
    setSelectedSubject("all");
    setSelectedTrack("all");
    setSearchQuery("");
    setSelectedYear(2026);
    setSelectedTerm("Sep");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setActiveView("papers");
        window.setTimeout(() => searchInputRef.current?.focus(), 40);
      } else if (e.key === "/" && !isTyping) {
        e.preventDefault();
        setActiveView("papers");
        window.setTimeout(() => searchInputRef.current?.focus(), 40);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Keep browser URL, document title, description, canonical, and og:url synchronized for SEO & sharing
  useEffect(() => {
    if (typeof window === "undefined") return;

    const params = new URLSearchParams();
    let seoTitle = "PYQ Hub — IITM BS Diploma PYQs (Quiz 1, Quiz 2 & End-Term)";
    let seoDescription =
      `Access ${TOTAL_AVAILABLE_PDFS} IITM BS Diploma previous year question papers (2021–2026) across 13 Data Science & Programming courses—Quiz 1, Quiz 2, and End-Term PDFs free.`;

    if (activeView === "subjects") {
      params.set("view", "subjects");
      seoTitle = "IITM BS Diploma Subjects (13 Courses) — PYQ Hub";
      seoDescription =
        "Browse all 13 IITM BS Diploma Data Science & Programming courses with term-wise Quiz 1, Quiz 2, and End-Term (FN & AN) previous year question papers.";
    } else if (activeView === "saved") {
      params.set("view", "saved");
      seoTitle = "Saved & Practiced Papers — PYQ Hub";
    } else if (activeView === "community") {
      params.set("view", "community");
      seoTitle = "Student Community — PYQ Hub";
    } else if (activeView === "contribute") {
      params.set("view", "contribute");
      seoTitle = "Submit Question Papers & Feedback — PYQ Hub";
    } else if (selectedSubject !== "all" && COURSE_MAP[selectedSubject]) {
      const c = COURSE_MAP[selectedSubject];
      params.set("subject", c.code);
      seoTitle = `${c.name} (${c.code}) PYQs — PYQ Hub`;
      seoDescription = `Download ${c.name} (${c.code} · ${c.shortName}) IITM BS Diploma Quiz 1, Quiz 2, and End-Term (FN & AN) previous year question paper PDFs across all terms.`;
    } else if (selectedYear !== "all" && selectedTerm !== "all") {
      const isDefaultHome =
        selectedYear === LATEST_COMPLETED_TERM?.year &&
        selectedTerm === LATEST_COMPLETED_TERM?.term;
      if (!isDefaultHome) {
        params.set("term", `${selectedYear}-${selectedTerm}`);
        seoTitle = `${selectedTerm} ${selectedYear} IITM BS Diploma PYQs — PYQ Hub`;
        seoDescription = `Free ${selectedTerm} ${selectedYear} IITM BS Diploma Quiz 1, Quiz 2, and End-Term (FN & AN) question paper PDFs for all Data Science and Programming courses.`;
      }
    } else if (selectedYear === "all" && selectedTerm === "all") {
      params.set("term", "all");
    }

    const queryStr = params.toString();
    const nextPath = queryStr ? `${window.location.pathname}?${queryStr}` : window.location.pathname;
    if (`${window.location.pathname}${window.location.search}` !== nextPath) {
      window.history.replaceState(null, "", nextPath);
    }

    document.title = seoTitle;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute("content", seoDescription);

    const canonicalUrl = `${window.location.origin}${nextPath}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement("meta");
      ogUrlMeta.setAttribute("property", "og:url");
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute("content", canonicalUrl);
  }, [activeView, selectedSubject, selectedYear, selectedTerm]);

  const handleYearChange = (year: number | "all") => {
    setSelectedYear(year);
    if (year !== "all" && selectedTerm !== "all") {
      const validTerms = TERMS.filter((t) => t.year === year).map((t) => t.term);
      if (!validTerms.includes(selectedTerm)) {
        setSelectedTerm("all");
      }
    }
  };

  const handleSelectYearTerm = (year: number | "all", term: TermSeason | "all") => {
    setActiveView("papers");
    setSelectedYear(year);
    setSelectedTerm(term);
  };

  const handleSelectSubject = useCallback((courseCode: string) => {
    setActiveView("papers");
    setSelectedSubject(courseCode);
    setSelectedTrack("all");
    setSelectedYear("all");
    setSelectedTerm("all");
    setSearchQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedYear("all");
    setSelectedTerm("all");
    setSelectedSubject("all");
    setSelectedTrack("all");
    setSelectedExam("all");
    setHideNotOffered(true);
  };

  const handleGoHome = () => {
    setActiveView("papers");
    setSearchQuery("");
    setSelectedYear(LATEST_COMPLETED_TERM?.year ?? "all");
    setSelectedTerm(LATEST_COMPLETED_TERM?.term ?? "all");
    setSelectedSubject("all");
    setSelectedTrack("all");
    setSelectedExam("all");
    setHideNotOffered(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedYear !== "all" ||
    selectedTerm !== "all" ||
    selectedSubject !== "all" ||
    selectedTrack !== "all" ||
    selectedExam !== "all" ||
    !hideNotOffered;

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return PYQ_RECORDS.filter((record) => {
      const course = COURSE_MAP[record.courseCode];
      if (!course) return false;

      if (selectedYear !== "all" && record.year !== selectedYear) return false;
      if (selectedTerm !== "all" && record.term !== selectedTerm) return false;
      if (selectedSubject !== "all" && record.courseCode !== selectedSubject) return false;
      if (selectedTrack !== "all" && course.track !== selectedTrack) return false;

      if (selectedExam === "q3" && !record.papers.q3) return false;

      if (hideNotOffered) {
        const slotsToCheck: ExamSlotKey[] =
          selectedExam === "all"
            ? record.papers.q3
              ? ["q1", "q2", "q3", "fn", "an"]
              : ["q1", "q2", "fn", "an"]
            : [selectedExam];

        const hasMeaningfulSlot = slotsToCheck.some((slot) => {
          const entry = record.papers[slot];
          return entry && entry.status !== "not_applicable";
        });
        if (!hasMeaningfulSlot) return false;
      }

      if (q) {
        const termLabel = `${record.term} ${record.year}`.toLowerCase();
        const paperNames = ALL_SLOTS.map((s) => record.papers[s]?.label ?? "")
          .join(" ")
          .toLowerCase();
        const haystack =
          `${course.code} ${course.name} ${course.shortName} ${course.track} ${termLabel} ${paperNames}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    searchQuery,
    selectedYear,
    selectedTerm,
    selectedSubject,
    selectedTrack,
    selectedExam,
    hideNotOffered,
  ]);

  const isDesktop = useIsDesktop();
  const deferredRecords = useDeferredValue(filteredRecords);
  const deferredExam = useDeferredValue(selectedExam);
  const deferredDesktopDisplayMode = useDeferredValue(desktopDisplayMode);

  const stats = useMemo(() => {
    let availablePdfs = 0;
    let toBeAdded = 0;
    let solvedInView = 0;

    const slotsForStat: ExamSlotKey[] =
      selectedExam === "all" ? ALL_SLOTS : [selectedExam];

    for (const record of filteredRecords) {
      for (const slot of slotsForStat) {
        const paper = record.papers[slot];
        if (!paper) continue;
        if (paper.status === "available") {
          availablePdfs += 1;
          if (solved.has(makePaperKey(record.id, slot))) {
            solvedInView += 1;
          }
        } else if (paper.status === "to_be_added") {
          toBeAdded += 1;
        }
      }
    }

    return {
      rows: filteredRecords.length,
      availablePdfs,
      toBeAdded,
      solvedInView,
    };
  }, [filteredRecords, selectedExam, solved]);

  const showSep2026Notice =
    activeView === "papers" &&
    filteredRecords.some((r) => r.termId === "2026-Sep") &&
    stats.toBeAdded > 0;

  const breadcrumbItems = useMemo(() => {
    const items: { label: string; onClick?: () => void }[] = [
      {
        label: "PYQ Hub",
        onClick: () => {
          setActiveView("papers");
          setSearchQuery("");
          setSelectedYear("all");
          setSelectedTerm("all");
          setSelectedSubject("all");
          setSelectedTrack("all");
          setSelectedExam("all");
          setHideNotOffered(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
    ];
    if (activeView === "subjects") {
      items.push({ label: "Subjects" });
    } else if (activeView === "saved") {
      items.push({ label: "Saved & Progress" });
    } else if (activeView === "community") {
      items.push({ label: "Community" });
    } else if (activeView === "contribute") {
      items.push({ label: "Submit & Feedback" });
    } else {
      if (selectedSubject !== "all" && COURSE_MAP[selectedSubject]) {
        items.push({ label: COURSE_MAP[selectedSubject].name });
      } else if (selectedYear !== "all" && selectedTerm !== "all") {
        const yearToSelect = selectedYear;
        items.push(
          {
            label: String(yearToSelect),
            onClick: () => {
              setActiveView("papers");
              setSelectedSubject("all");
              setSelectedYear(yearToSelect);
              setSelectedTerm("all");
              window.scrollTo({ top: 0, behavior: "smooth" });
            },
          },
          { label: `${selectedTerm} ${yearToSelect}` }
        );
      } else if (selectedYear !== "all") {
        items.push({ label: String(selectedYear) });
      } else if (selectedTerm !== "all") {
        items.push({ label: `${selectedTerm} Terms` });
      } else {
        items.push({ label: "All Papers" });
      }
    }
    return items;
  }, [activeView, selectedSubject, selectedYear, selectedTerm]);

  const pageTitle = useMemo(() => {
    if (activeView === "subjects") return "Diploma Subjects";
    if (activeView === "saved") return "Saved & Practiced Papers";
    if (activeView === "community") return "Student Community";
    if (activeView === "contribute") return "Submit & Feedback";
    if (selectedSubject !== "all" && COURSE_MAP[selectedSubject]) {
      return COURSE_MAP[selectedSubject].name;
    }
    if (selectedYear !== "all" && selectedTerm !== "all") {
      return `${selectedTerm} ${selectedYear} Question Papers`;
    }
    if (selectedYear !== "all") {
      return `${selectedYear} Question Papers`;
    }
    return "Diploma Question Papers";
  }, [activeView, selectedSubject, selectedYear, selectedTerm]);

  const pageSubtitle = useMemo(() => {
    if (activeView === "subjects") {
      return "Browse all 13 IITM BS Diploma courses across Data Science and Programming tracks.";
    }
    if (activeView === "saved") {
      return "Quick access to papers you bookmarked for revision and papers you have already practiced.";
    }
    if (activeView === "community") {
      return "Subject-wise WhatsApp communities for IITM BS Diploma learners.";
    }
    if (activeView === "contribute") {
      return "Share missing term question papers, report broken links, or suggest site improvements.";
    }
    if (selectedSubject !== "all" && COURSE_MAP[selectedSubject]) {
      const c = COURSE_MAP[selectedSubject];
      return `${c.code} · ${c.track} · All term-wise Quizzes and End-Term (FN & AN) papers.`;
    }
    return "Quiz 1, Quiz 2, and End-Term (Forenoon & Afternoon) papers compiled across 16 terms from Sep 2021 to Sep 2026.";
  }, [activeView, selectedSubject]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-ambient-canvas flex min-h-screen text-slate-900 dark:text-zinc-100">
        {/* Desktop Sidebar & Mobile Drawer */}
        <Sidebar
          activeView={activeView}
          selectedYear={selectedYear}
          selectedTerm={selectedTerm}
          selectedSubject={selectedSubject}
          bookmarkCount={bookmarks.size}
          solvedCount={solved.size}
          mobileOpen={mobileNavOpen}
          onCloseMobile={() => setMobileNavOpen(false)}
          onNavigateView={setActiveView}
          onSelectYearTerm={handleSelectYearTerm}
          onGoHome={handleGoHome}
        />

        {/* Main workspace */}
        <div className="flex min-w-0 flex-1 flex-col pb-20 lg:pb-10">
          {/* Top Bar */}
          <header className="sticky top-0 z-30 flex h-14 transform-gpu items-center justify-between gap-3 border-b border-white/80 bg-white/82 px-4 shadow-[0_4px_20px_-12px_rgba(79,70,229,0.12)] backdrop-blur-md lg:h-16 lg:px-8 lg:backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#0B0C10]/86 dark:shadow-none">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/85 bg-white/80 text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_14px_-6px_rgba(79,70,229,0.14)] transition-colors hover:bg-white lg:hidden dark:border-white/[0.1] dark:bg-[#14161D] dark:text-zinc-200 dark:shadow-none dark:hover:bg-[#1D1F28]"
              >
                <Menu className="h-5 w-5" />
              </button>

              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-0.5 text-sm">
                {breadcrumbItems.map((crumb, idx) => {
                  const isLast = idx === breadcrumbItems.length - 1;
                  return (
                    <span key={`${crumb.label}-${idx}`} className="flex min-w-0 items-center gap-0.5">
                      {idx > 0 && (
                        <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-slate-400 sm:block dark:text-zinc-600" />
                      )}
                      {isLast || !crumb.onClick ? (
                        <span
                          aria-current={isLast ? "page" : undefined}
                          className={
                            isLast
                              ? "truncate px-1 font-semibold text-slate-900 dark:text-zinc-100"
                              : "hidden truncate px-1 text-slate-500 sm:inline dark:text-zinc-400"
                          }
                        >
                          {crumb.label}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={crumb.onClick}
                          className="hidden cursor-pointer truncate rounded-lg px-1.5 py-0.5 text-slate-500 transition-colors hover:bg-slate-900/[0.06] hover:text-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/30 sm:inline-flex dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
                        >
                          {crumb.label}
                        </button>
                      )}
                    </span>
                  );
                })}
              </nav>
            </div>

            {/* Right Actions */}
            <div className="flex shrink-0 items-center gap-2">
              {activeView === "papers" && (
                <div
                  role="group"
                  aria-label="Layout view"
                  className="relative hidden grid-cols-2 items-center rounded-xl border border-white/85 bg-white/75 p-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_14px_-6px_rgba(79,70,229,0.14)] md:grid dark:border-white/[0.1] dark:bg-[#14161D] dark:shadow-none"
                >
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ x: desktopDisplayMode === "cards" ? "0%" : "100%" }}
                    transition={SNAPPY_SLIDE_SPRING}
                    className="pointer-events-none absolute inset-y-0.5 left-0.5 z-0 w-[calc(50%-2px)] rounded-lg bg-white shadow-[0_2px_8px_-2px_rgba(79,70,229,0.2)] dark:bg-[#232631] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  />
                  <button
                    type="button"
                    onClick={() => setDesktopDisplayMode("cards")}
                    title="Card grid view"
                    aria-label="Switch to card view"
                    aria-pressed={desktopDisplayMode === "cards"}
                    className={`relative z-10 flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors ${
                      desktopDisplayMode === "cards"
                        ? "text-indigo-700 dark:text-white"
                        : "text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-100"
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    <span>Cards</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDesktopDisplayMode("table")}
                    title="Horizontal rows view"
                    aria-label="Switch to rows view"
                    aria-pressed={desktopDisplayMode === "table"}
                    className={`relative z-10 flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors ${
                      desktopDisplayMode === "table"
                        ? "text-indigo-700 dark:text-white"
                        : "text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-100"
                    }`}
                  >
                    <Rows3 className="h-3.5 w-3.5" />
                    <span>Rows</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={(e) => toggleTheme(e)}
                title={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/85 bg-white/75 text-slate-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_10px_-4px_rgba(79,70,229,0.14)] transition-[transform,background-color,border-color,color] active:scale-95 hover:border-indigo-300/75 hover:bg-white hover:text-indigo-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-400 dark:shadow-none dark:hover:border-white/[0.16] dark:hover:bg-white/[0.09] dark:hover:text-zinc-100"
              >
                {theme === "light" ? (
                  <Moon className="h-[17px] w-[17px]" />
                ) : (
                  <Sun className="h-[17px] w-[17px]" />
                )}
              </button>
            </div>
          </header>

          {/* Smooth Running-Text Update Ticker (Raycast / Linear-inspired highlight) */}
          {showUpdateTicker && (
            <div
              role="region"
              aria-label="Latest paper updates"
              className="relative isolate overflow-hidden border-b border-slate-200/80 bg-white/90 text-slate-600 dark:border-white/[0.08] dark:bg-[#0D1017]/92 dark:text-zinc-300"
            >
              {/* Soft centered orange spotlight bloom (highlights the bar without filling the background) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_46%_140%_at_50%_100%,rgba(249,115,22,0.12),transparent_72%)] dark:bg-[radial-gradient(ellipse_46%_150%_at_50%_100%,rgba(249,115,22,0.20),transparent_74%)]"
              />
              {/* Crisp glowing orange gradient hairline along the bottom edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-orange-500/70 to-transparent dark:via-orange-400/80"
              />

              <div className="mx-auto flex h-9.5 w-full max-w-[1400px] items-center gap-3 px-4 sm:px-6 lg:px-8">
                {/* Compact vibrant warm-orange jewel badge with live ping dot */}
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-[0_2px_10px_-2px_rgba(249,115,22,0.65)]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-80" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                  New
                </span>

                <button
                  type="button"
                  onClick={handleOpenSep2026Update}
                  title="Open Sep 2026 Quiz 2 question papers"
                  className="pyq-ticker-wrap pyq-ticker-mask group min-w-0 flex-1 cursor-pointer overflow-hidden py-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/35"
                >
                  <span className="pyq-ticker-track text-xs font-medium whitespace-nowrap">
                    {[0, 1].map((dup) => (
                      <span
                        key={dup}
                        aria-hidden={dup === 1 ? true : undefined}
                        className="inline-flex shrink-0 items-center gap-8 pr-8"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <span className="font-semibold text-slate-900 dark:text-white">
                            Sep 2026 Quiz 2 papers are live
                          </span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-zinc-600">
                            ·
                          </span>
                          <span className="text-slate-600 dark:text-zinc-300/90">
                            MLF, MLT, BDM, DBMS, PDSA, MAD I &amp; Java
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full border border-orange-500/30 bg-orange-500/[0.09] px-2.5 py-0.5 text-[11px] font-semibold text-orange-600 transition-colors group-hover:border-orange-500/45 group-hover:bg-orange-500/[0.15] dark:border-orange-400/30 dark:bg-orange-500/[0.14] dark:text-orange-200 dark:group-hover:border-orange-400/45 dark:group-hover:bg-orange-500/[0.22]">
                            Open Sep 2026
                            <span
                              aria-hidden="true"
                              className="inline-block transition-transform duration-150 group-hover:translate-x-0.5"
                            >
                              →
                            </span>
                          </span>
                        </span>
                        <span aria-hidden="true" className="text-orange-500/55 dark:text-orange-400/55">
                          ✦
                        </span>
                        <span className="inline-flex items-center gap-2.5">
                          <span className="font-semibold text-slate-900 dark:text-white">
                            {TOTAL_AVAILABLE_PDFS} Diploma PYQ PDFs indexed
                          </span>
                          <span aria-hidden="true" className="text-slate-300 dark:text-zinc-600">
                            ·
                          </span>
                          <span className="text-slate-600 dark:text-zinc-300/90">
                            Quiz 1, Quiz 2 &amp; End-Term (2021–2026)
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-slate-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-slate-800 transition-colors group-hover:border-slate-300 group-hover:bg-slate-200/70 dark:border-white/12 dark:bg-white/[0.07] dark:text-zinc-100 dark:group-hover:border-white/20 dark:group-hover:bg-white/[0.12]">
                            Browse now
                            <span
                              aria-hidden="true"
                              className="inline-block transition-transform duration-150 group-hover:translate-x-0.5"
                            >
                              →
                            </span>
                          </span>
                        </span>
                        <span aria-hidden="true" className="text-orange-500/55 dark:text-orange-400/55">
                          ✦
                        </span>
                      </span>
                    ))}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleDismissTicker}
                  aria-label="Dismiss update announcement"
                  title="Dismiss"
                  className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-900/[0.06] hover:text-slate-700 dark:text-zinc-500 dark:hover:bg-white/[0.08] dark:hover:text-zinc-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Main Content Container */}
          <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 pt-6 sm:px-6 lg:px-8">
            {/* Page Header */}
            <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px] dark:text-white">
                  {pageTitle}
                </h1>
                <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
                  {pageSubtitle}
                </p>
              </div>

              {activeView === "papers" && selectedSubject !== "all" && (
                <button
                  type="button"
                  onClick={() => setSelectedSubject("all")}
                  className="self-start cursor-pointer rounded-xl border border-white/90 bg-white/78 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_14px_-6px_rgba(79,70,229,0.14)] transition-colors hover:border-indigo-300/80 hover:bg-white hover:text-indigo-700 sm:self-auto dark:border-white/[0.1] dark:bg-[#14161D] dark:text-zinc-100 dark:shadow-none dark:hover:border-white/[0.2] dark:hover:bg-[#1D1F28] dark:hover:text-white"
                >
                  All 13 Subjects
                </button>
              )}
            </div>

            <AnimatePresence mode="wait">
              {activeView === "papers" && (
                <motion.div
                  key="view-papers"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="space-y-5"
                >
                  {/* Summary Metrics Row with luminous glass surfaces */}
                  <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    <div className="rounded-2xl border border-white/90 bg-white/76 px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.94),0_10px_28px_-14px_rgba(79,70,229,0.14),0_2px_6px_-2px_rgba(15,23,42,0.04)] dark:border-white/[0.08] dark:bg-[#14161D]/92 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_28px_-14px_rgba(0,0,0,0.65)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          Available PDFs
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-indigo-200/70 bg-indigo-50/75 text-indigo-600 shadow-2xs dark:border-white/[0.08] dark:bg-[#1E202A] dark:text-[#A5B4FC] dark:shadow-none">
                          <FileText className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                        {stats.availablePdfs}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                        Previous term papers
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/90 bg-white/76 px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.94),0_10px_28px_-14px_rgba(79,70,229,0.14),0_2px_6px_-2px_rgba(15,23,42,0.04)] dark:border-white/[0.08] dark:bg-[#14161D]/92 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_28px_-14px_rgba(0,0,0,0.65)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          Course × Term Rows
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-violet-200/70 bg-violet-50/75 text-violet-600 shadow-2xs dark:border-white/[0.08] dark:bg-[#1E202A] dark:text-[#F0ABFC] dark:shadow-none">
                          <Layers className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                        {stats.rows}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                        Matching active filters
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/90 bg-white/76 px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.94),0_10px_28px_-14px_rgba(79,70,229,0.14),0_2px_6px_-2px_rgba(15,23,42,0.04)] dark:border-white/[0.08] dark:bg-[#14161D]/92 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_28px_-14px_rgba(0,0,0,0.65)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          Sep 2026 Pending
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-sky-200/70 bg-sky-50/75 text-sky-600 shadow-2xs dark:border-white/[0.08] dark:bg-[#1E202A] dark:text-[#5EEAD4] dark:shadow-none">
                          <Clock className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                        {stats.toBeAdded}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                        Marked &ldquo;To be added&rdquo;
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/90 bg-white/76 px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.94),0_10px_28px_-14px_rgba(79,70,229,0.14),0_2px_6px_-2px_rgba(15,23,42,0.04)] dark:border-white/[0.08] dark:bg-[#14161D]/92 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_28px_-14px_rgba(0,0,0,0.65)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                          Practiced
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-200/70 bg-emerald-50/75 text-emerald-600 shadow-2xs dark:border-white/[0.08] dark:bg-[#1E202A] dark:text-emerald-400 dark:shadow-none">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <div className="mt-1.5 font-mono text-2xl font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                        {stats.solvedInView}
                        <span className="text-sm font-medium text-slate-400 dark:text-zinc-500">
                          /{stats.availablePdfs}
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                        Saved locally on this device
                      </div>
                    </div>
                  </div>

                  {/* Filter Bar */}
                  <FilterBar
                    searchRef={searchInputRef}
                    searchQuery={searchQuery}
                    selectedYear={selectedYear}
                    selectedTerm={selectedTerm}
                    selectedSubject={selectedSubject}
                    selectedTrack={selectedTrack}
                    selectedExam={selectedExam}
                    hideNotOffered={hideNotOffered}
                    hasActiveFilters={hasActiveFilters}
                    onSearchChange={setSearchQuery}
                    onYearChange={handleYearChange}
                    onTermChange={setSelectedTerm}
                    onSelectYearTerm={handleSelectYearTerm}
                    onSubjectChange={setSelectedSubject}
                    onTrackChange={setSelectedTrack}
                    onExamChange={setSelectedExam}
                    onToggleHideNotOffered={() => setHideNotOffered((prev) => !prev)}
                    onResetFilters={handleResetFilters}
                  />

                  {/* Quick Term Jump Strip */}
                  <LayoutGroup id="quick-jump-group">
                    <motion.div
                      layoutScroll
                      className="flex items-center gap-2 overflow-x-auto py-1.5"
                    >
                      <span className="shrink-0 text-[11px] font-semibold uppercase tracking-wider text-slate-500/80 dark:text-zinc-500">
                        Quick jump:
                      </span>
                      {QUICK_TERMS.map((qt) => {
                        const active = selectedYear === qt.year && selectedTerm === qt.term;
                        return (
                          <button
                            key={qt.label}
                            type="button"
                            aria-pressed={active}
                            onClick={() => handleSelectYearTerm(qt.year, qt.term)}
                            className={`relative inline-flex shrink-0 cursor-pointer items-center rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                              active
                                ? "z-10 border-transparent text-white"
                                : "z-0 border-white/90 bg-white/78 text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_12px_-6px_rgba(79,70,229,0.14)] hover:border-indigo-300/80 hover:bg-white hover:text-indigo-700 dark:border-white/[0.09] dark:bg-[#14161D] dark:text-zinc-300 dark:shadow-none dark:hover:border-white/[0.18] dark:hover:bg-[#1C1F28] dark:hover:text-white"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="quick-jump-active-pill"
                                transition={SNAPPY_SLIDE_SPRING}
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-px z-0 rounded-xl border border-indigo-400/80 bg-gradient-to-b from-indigo-500 to-indigo-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_8px_18px_-6px_rgba(79,70,229,0.5)] dark:border-indigo-400/60 dark:from-[#6366F1] dark:to-[#4F46E5] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_20px_-6px_rgba(99,102,241,0.55)]"
                              />
                            )}
                            <span className="relative z-10 inline-flex items-center gap-1.5">
                              <span>{qt.label}</span>
                              {qt.tag && (
                                <span
                                  className={`text-[10px] font-medium transition-colors ${
                                    active
                                      ? "text-indigo-100 dark:text-indigo-100"
                                      : "text-indigo-500 dark:text-[#A5B4FC]"
                                  }`}
                                >
                                  · {qt.tag}
                                </span>
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </motion.div>
                  </LayoutGroup>

                  {/* Calm Frosted-Glass Sep 2026 Notice */}
                  {showSep2026Notice && (
                    <div className="flex items-start gap-3 rounded-2xl border border-indigo-200/75 bg-white/78 px-4 py-3 text-sm text-slate-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_-14px_rgba(79,70,229,0.14)] dark:border-white/[0.09] dark:bg-[#14161D]/94 dark:text-zinc-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500 dark:text-[#A5B4FC]" />
                      <div className="leading-relaxed">
                        <span className="font-semibold text-indigo-950 dark:text-white">
                          Sep 2026 papers are currently being updated:
                        </span>{" "}
                        Quiz 1 and Quiz 2 PDFs are live for most subjects, while remaining Quiz 2 and End-Term (FN &amp; AN) slots marked{" "}
                        <span className="font-semibold text-indigo-900 dark:text-[#A5B4FC]">
                          &ldquo;To be added&rdquo;
                        </span>{" "}
                        will be published as exams conclude.
                      </div>
                    </div>
                  )}

                  {/* Results */}
                  {deferredRecords.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-indigo-200/85 bg-white/75 px-6 py-16 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] dark:border-white/[0.12] dark:bg-[#14161D] dark:shadow-none">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-200/70 bg-white/90 text-indigo-500 shadow-xs dark:border-white/[0.1] dark:bg-[#1E202A] dark:text-[#A5B4FC] dark:shadow-none">
                        <FileSearch className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-zinc-100">
                        No matching papers found
                      </h3>
                      <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-zinc-400">
                        Try adjusting your year, term, subject, or search query—or toggle showing courses that were not offered in that term.
                      </p>
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="mt-5 rounded-xl bg-gradient-to-b from-indigo-500 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_20px_-6px_rgba(79,70,229,0.45)] transition-all hover:from-indigo-500 hover:to-indigo-700 dark:bg-gradient-to-b dark:from-[#6366F1] dark:to-[#4F46E5] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_22px_-6px_rgba(99,102,241,0.45)] dark:hover:from-[#818CF8] dark:hover:to-[#4F46E5]"
                      >
                        Reset all filters
                      </button>
                    </div>
                  ) : isDesktop && deferredDesktopDisplayMode === "table" ? (
                    <PapersTable
                      records={deferredRecords}
                      selectedExam={deferredExam}
                      bookmarks={bookmarks}
                      solved={solved}
                      onToggleBookmark={toggleBookmark}
                      onToggleSolved={toggleSolved}
                      onSelectSubject={handleSelectSubject}
                    />
                  ) : (
                    <PapersCardGrid
                      records={deferredRecords}
                      selectedExam={deferredExam}
                      bookmarks={bookmarks}
                      solved={solved}
                      onToggleBookmark={toggleBookmark}
                      onToggleSolved={toggleSolved}
                      onSelectSubject={handleSelectSubject}
                    />
                  )}
                </motion.div>
              )}

              {activeView === "subjects" && (
                <motion.div
                  key="view-subjects"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                >
                  <SubjectsDirectory
                    solved={solved}
                    onSelectSubject={handleSelectSubject}
                  />
                </motion.div>
              )}

              {activeView === "saved" && (
                <motion.div
                  key="view-saved"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                >
                  <SavedView
                    bookmarks={bookmarks}
                    solved={solved}
                    onToggleBookmark={toggleBookmark}
                    onToggleSolved={toggleSolved}
                    onClearBookmarks={clearBookmarks}
                    onClearSolved={clearSolved}
                    onBrowsePapers={() => setActiveView("papers")}
                  />
                </motion.div>
              )}

              {activeView === "community" && (
                <motion.div
                  key="view-community"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                >
                  <UpcomingView
                    mode="community"
                    onBrowsePapers={() => setActiveView("papers")}
                  />
                </motion.div>
              )}

              {activeView === "contribute" && (
                <motion.div
                  key="view-contribute"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                >
                  <UpcomingView
                    mode="contribute"
                    onBrowsePapers={() => setActiveView("papers")}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Minimal SEO & Student FAQ Footer */}
            <footer className="mt-10 border-t border-slate-900/[0.06] pt-6 pb-4 dark:border-white/[0.07]">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                    About PYQ Hub · IITM BS Diploma Archive
                  </h2>
                  <span className="text-xs text-slate-400 dark:text-zinc-500">
                    16 Terms (Sep 2021 – Sep 2026) · 13 Courses · {TOTAL_AVAILABLE_PDFS} PDFs
                  </span>
                </div>
                <p className="max-w-4xl text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
                  PYQ Hub is a free, zero-login archive of IIT Madras BS Diploma previous year
                  question papers covering Quiz 1, Quiz 2, and End-Term (Forenoon &amp; Afternoon)
                  exams across Data Science (MLF, MLT, MLP, BDM, BA, TDS, DL &amp; GenAI) and
                  Programming (DBMS, PDSA, MAD I, Java, MAD II, System Commands).
                </p>

                <div className="grid grid-cols-1 items-start gap-2 md:grid-cols-2">
                  {[SEO_FAQS.slice(0, Math.ceil(SEO_FAQS.length / 2)), SEO_FAQS.slice(Math.ceil(SEO_FAQS.length / 2))].map(
                    (colItems, colIdx) => (
                      <div key={colIdx} className="flex flex-col gap-2">
                        {colItems.map((item) => (
                          <details
                            key={item.q}
                            className="group rounded-xl border border-white/85 bg-white/72 px-3.5 py-2.5 text-xs transition-colors open:bg-white/90 dark:border-white/[0.07] dark:bg-[#14161D]/85 dark:open:bg-[#171920]"
                          >
                            <summary className="flex cursor-pointer list-none items-start justify-between gap-2.5 font-semibold text-slate-700 transition-colors group-hover:text-indigo-600 [&::-webkit-details-marker]:hidden dark:text-zinc-200 dark:group-hover:text-white">
                              <span>{item.q}</span>
                              <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 group-open:rotate-90 group-open:text-indigo-500 dark:text-zinc-500 dark:group-open:text-indigo-300" />
                            </summary>
                            <p className="mt-1.5 leading-relaxed text-slate-500 dark:text-zinc-400">
                              {item.a}
                            </p>
                          </details>
                        ))}
                      </div>
                    )
                  )}
                </div>
              </div>
            </footer>
          </main>
        </div>

        {/* Mobile Bottom Navigation Bar */}
        <nav
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 z-40 grid transform-gpu grid-cols-3 border-t border-white/85 bg-white/88 shadow-[0_-6px_20px_-10px_rgba(79,70,229,0.14)] backdrop-blur-md lg:hidden dark:border-white/[0.08] dark:bg-[#101116]/94 dark:shadow-none"
        >
          <button
            type="button"
            onClick={() => setActiveView("papers")}
            className={`flex min-h-[58px] flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${
              activeView === "papers"
                ? "text-indigo-600 dark:text-indigo-300"
                : "text-slate-500 dark:text-zinc-400"
            }`}
          >
            <Layers className="h-5 w-5" />
            <span>Papers</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView("subjects")}
            className={`flex min-h-[58px] flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${
              activeView === "subjects"
                ? "text-indigo-600 dark:text-indigo-300"
                : "text-slate-500 dark:text-zinc-400"
            }`}
          >
            <BookOpen className="h-5 w-5" />
            <span>Subjects</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView("saved")}
            className={`flex min-h-[58px] flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${
              activeView === "saved"
                ? "text-indigo-600 dark:text-indigo-300"
                : "text-slate-500 dark:text-zinc-400"
            }`}
          >
            <Bookmark className="h-5 w-5" />
            <span>Saved ({bookmarks.size})</span>
          </button>
        </nav>
      </div>
    </MotionConfig>
  );
}
