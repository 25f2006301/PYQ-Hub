import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  Bookmark,
  Calendar,
  ChevronDown,
  ChevronRight,
  Clock,
  GraduationCap,
  Layers,
  MessageSquarePlus,
  Users,
  X,
} from "lucide-react";
import { TERMS, YEARS } from "../data/pyqData";
import type { TermSeason } from "../data/pyqData";

export type ActiveView = "papers" | "subjects" | "saved" | "community" | "contribute";

interface SidebarProps {
  activeView: ActiveView;
  selectedYear: number | "all";
  selectedTerm: TermSeason | "all";
  selectedSubject: string;
  bookmarkCount: number;
  solvedCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigateView: (view: ActiveView) => void;
  onSelectYearTerm: (year: number | "all", term: TermSeason | "all") => void;
  onGoHome: () => void;
}

export function Sidebar({
  activeView,
  selectedYear,
  selectedTerm,
  selectedSubject,
  bookmarkCount,
  solvedCount,
  mobileOpen,
  onCloseMobile,
  onNavigateView,
  onSelectYearTerm,
  onGoHome,
}: SidebarProps) {
  const [expandedYears, setExpandedYears] = useState<Record<number, boolean>>(() => ({
    [YEARS[0]]: true,
  }));

  const toggleYearExpand = (year: number) => {
    setExpandedYears((prev) => ({ ...prev, [year]: !prev[year] }));
  };

  const handleYearClick = (year: number) => {
    setExpandedYears((prev) => ({ ...prev, [year]: !prev[year] }));
    onSelectYearTerm(year, "all");
    onCloseMobile();
  };

  const handleTermClick = (year: number, term: TermSeason) => {
    onSelectYearTerm(year, term);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex h-full flex-col">
      {/* Brand header — seamless with main top header (no dividing vertical border) */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/75 bg-white/52 shadow-[0_4px_24px_-12px_rgba(79,70,229,0.12)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/[0.08] dark:bg-[#0B0C10]/64 dark:shadow-none">
        <button
          type="button"
          onClick={() => {
            onGoHome();
            onCloseMobile();
          }}
          title="Go to Home (May 2026)"
          aria-label="PYQ Hub Home"
          className="flex h-full flex-1 cursor-pointer items-center gap-3 px-5 text-left transition-colors hover:bg-slate-900/[0.045] focus:outline-none dark:hover:bg-white/[0.04]"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-indigo-600 text-white shadow-md shadow-indigo-500/25 dark:from-indigo-500 dark:via-violet-500 dark:to-indigo-600">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="font-display text-[15px] font-bold tracking-tight text-slate-900 dark:text-white">
              PYQ Hub
            </div>
            <div className="truncate text-[11px] font-medium text-slate-500 dark:text-zinc-400">
              IITM BS Diploma · 2021–2026
            </div>
          </div>
        </button>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="mr-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 lg:hidden dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Sidebar body + footer below the top bar */}
      <div className="flex min-h-0 flex-1 flex-col bg-white/58 backdrop-blur-2xl backdrop-saturate-150 lg:border-r lg:border-white/75 lg:shadow-[1px_0_24px_-12px_rgba(79,70,229,0.12)] dark:bg-[#101116]/72 dark:lg:border-white/[0.08] dark:lg:shadow-none">
        {/* Scrollable navigation body */}
        <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-1">
          <div className="px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
            Explore
          </div>
          <button
            type="button"
            onClick={() => {
              onSelectYearTerm("all", "all");
              onCloseMobile();
            }}
            className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
              activeView === "papers" && selectedYear === "all" && selectedSubject === "all"
                ? "bg-white/82 text-indigo-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_14px_-6px_rgba(79,70,229,0.22),0_0_0_1px_rgba(99,102,241,0.16)] dark:bg-[#1D1F28] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(255,255,255,0.1)]"
                : "text-slate-700 hover:bg-slate-900/[0.06] hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-white/[0.07] dark:hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 shrink-0" />
              All Papers
            </span>
            <span className="font-mono text-xs text-slate-400 tabular-nums dark:text-zinc-400">
              622
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigateView("subjects");
              onCloseMobile();
            }}
            className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
              activeView === "subjects"
                ? "bg-white/82 text-indigo-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_14px_-6px_rgba(79,70,229,0.22),0_0_0_1px_rgba(99,102,241,0.16)] dark:bg-[#1D1F28] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(255,255,255,0.1)]"
                : "text-slate-700 hover:bg-slate-900/[0.06] hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-white/[0.07] dark:hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <BookOpen className="h-4 w-4 shrink-0" />
              By Subject
            </span>
            <span className="font-mono text-xs text-slate-400 tabular-nums dark:text-zinc-400">
              13
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigateView("saved");
              onCloseMobile();
            }}
            className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
              activeView === "saved"
                ? "bg-white/82 text-indigo-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_14px_-6px_rgba(79,70,229,0.22),0_0_0_1px_rgba(99,102,241,0.16)] dark:bg-[#1D1F28] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(255,255,255,0.1)]"
                : "text-slate-700 hover:bg-slate-900/[0.06] hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-white/[0.07] dark:hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Bookmark className="h-4 w-4 shrink-0" />
              Saved & Progress
            </span>
            <span className="font-mono text-xs text-slate-400 tabular-nums dark:text-zinc-400">
              {bookmarkCount + solvedCount > 0 ? `${bookmarkCount}/${solvedCount}` : "0"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigateView("community");
              onCloseMobile();
            }}
            className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
              activeView === "community"
                ? "bg-white/82 text-indigo-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_14px_-6px_rgba(79,70,229,0.22),0_0_0_1px_rgba(99,102,241,0.16)] dark:bg-[#1D1F28] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(255,255,255,0.1)]"
                : "text-slate-700 hover:bg-slate-900/[0.06] hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-white/[0.07] dark:hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Users className="h-4 w-4 shrink-0" />
              Community
            </span>
            <span className="text-[11px] font-medium text-indigo-500/80 dark:text-indigo-300/80">
              Soon
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onNavigateView("contribute");
              onCloseMobile();
            }}
            className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
              activeView === "contribute"
                ? "bg-white/82 text-indigo-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_14px_-6px_rgba(79,70,229,0.22),0_0_0_1px_rgba(99,102,241,0.16)] dark:bg-[#1D1F28] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(255,255,255,0.1)]"
                : "text-slate-700 hover:bg-slate-900/[0.06] hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-white/[0.07] dark:hover:text-white"
            }`}
          >
            <span className="flex items-center gap-2.5">
              <MessageSquarePlus className="h-4 w-4 shrink-0" />
              Submit & Feedback
            </span>
            <span className="text-[11px] font-medium text-indigo-500/80 dark:text-indigo-300/80">
              Soon
            </span>
          </button>
        </div>

        {/* Year & Term tree */}
        <div className="mt-6">
          <div className="flex items-center justify-between px-2.5 pb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
              Browse by Year & Term
            </span>
            {selectedYear !== "all" && (
              <button
                type="button"
                onClick={() => {
                  onSelectYearTerm("all", "all");
                  onCloseMobile();
                }}
                className="cursor-pointer text-[11px] font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-300 dark:hover:text-indigo-200"
              >
                Clear
              </button>
            )}
          </div>

          <div className="space-y-0.5">
            {YEARS.map((year) => {
              const yearTerms = TERMS.filter((t) => t.year === year);
              const isExpanded = !!expandedYears[year];
              const isYearActive =
                activeView === "papers" && selectedYear === year && selectedTerm === "all";

              return (
                <div key={year}>
                  <div className="flex items-center">
                    <button
                      type="button"
                      onClick={() => toggleYearExpand(year)}
                      aria-label={`Toggle ${year} terms`}
                      className="flex h-8 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-900/[0.06] hover:text-slate-700 dark:text-zinc-500 dark:hover:bg-white/[0.08] dark:hover:text-zinc-200"
                    >
                      {isExpanded ? (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleYearClick(year)}
                      className={`flex flex-1 cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-sm font-medium transition-all ${
                        isYearActive
                          ? "bg-white/82 text-indigo-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_10px_-4px_rgba(79,70,229,0.2),0_0_0_1px_rgba(99,102,241,0.16)] dark:bg-[#1D1F28] dark:text-white dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]"
                          : "text-slate-700 hover:bg-slate-900/[0.06] hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-white/[0.07] dark:hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2 font-mono text-[13px] tabular-nums">
                        <Calendar className="h-3.5 w-3.5 text-slate-400 dark:text-zinc-500" />
                        {year}
                      </span>
                      <span className="text-[11px] text-slate-400 tabular-nums dark:text-zinc-500">
                        {yearTerms.length} {yearTerms.length === 1 ? "term" : "terms"}
                      </span>
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.16, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="ml-5 mt-0.5 space-y-0.5 border-l border-indigo-200/60 pl-2.5 pb-1 dark:border-white/[0.08]">
                          {yearTerms.map((term) => {
                            const isTermActive =
                              activeView === "papers" &&
                              selectedYear === term.year &&
                              selectedTerm === term.term;
                            return (
                              <button
                                key={term.id}
                                type="button"
                                onClick={() => handleTermClick(term.year, term.term)}
                                className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                                  isTermActive
                                    ? "bg-white/82 text-indigo-700 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_2px_10px_-4px_rgba(79,70,229,0.2),0_0_0_1px_rgba(99,102,241,0.16)] dark:bg-[#1D1F28] dark:text-white dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]"
                                    : "text-slate-600 hover:bg-slate-900/[0.06] hover:text-slate-950 dark:text-zinc-400 dark:hover:bg-white/[0.07] dark:hover:text-zinc-100"
                                }`}
                              >
                                <span>{term.label}</span>
                                <span className="font-mono text-[10.5px] text-slate-400 dark:text-zinc-500">
                                  {term.isUpcoming ? (
                                    <span className="font-sans text-[10.5px] font-medium text-indigo-500 dark:text-indigo-300">
                                      Updating
                                    </span>
                                  ) : (
                                    term.termCode
                                  )}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

        {/* Footer Foundation Level PYQs notice (no external redirect) */}
        <div className="shrink-0 border-t border-white/75 p-3.5 dark:border-white/[0.08]">
          <div className="flex items-center justify-between rounded-xl border border-dashed border-indigo-200/80 bg-white/45 px-3.5 py-2.5 text-xs font-medium text-slate-600 backdrop-blur-md dark:border-white/[0.12] dark:bg-[#161820] dark:text-zinc-400">
            <div>
              <div className="font-semibold text-slate-800 dark:text-zinc-100">
                Foundation Level PYQs
              </div>
              <div className="text-[11px] text-slate-500 dark:text-zinc-400">
                Coming soon
              </div>
            </div>
            <Clock className="h-3.5 w-3.5 shrink-0 text-indigo-400/80 dark:text-zinc-400" />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-[268px] shrink-0 lg:sticky lg:top-0 lg:block lg:h-screen">
        {navContent}
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 34 }}
              className="fixed inset-y-0 left-0 w-[288px] max-w-[85vw] shadow-2xl"
            >
              {navContent}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
