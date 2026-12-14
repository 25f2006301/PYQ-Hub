import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  COURSES,
  TERMS,
  YEARS,
  type CourseInfo,
  type CourseTrack,
  type ExamSlotKey,
  type TermInfo,
  type TermSeason,
} from "../data/pyqData";
import { GlassSelect, type GlassSelectOption } from "./GlassSelect";

export type ExamFilterValue = "all" | ExamSlotKey;

const SNAPPY_SLIDE_SPRING = {
  type: "spring" as const,
  stiffness: 460,
  damping: 38,
  mass: 0.8,
};

const TRACK_OPTIONS: readonly ("all" | CourseTrack)[] = ["all", "Data Science", "Programming"];

interface FilterBarProps {
  searchRef: RefObject<HTMLInputElement | null>;
  searchQuery: string;
  selectedYear: number | "all";
  selectedTerm: TermSeason | "all";
  selectedSubject: string;
  selectedTrack: "all" | CourseTrack;
  selectedExam: ExamFilterValue;
  hideNotOffered: boolean;
  hasActiveFilters: boolean;
  onSearchChange: (val: string) => void;
  onYearChange: (year: number | "all") => void;
  onTermChange: (term: TermSeason | "all") => void;
  onSelectYearTerm: (year: number | "all", term: TermSeason | "all") => void;
  onSubjectChange: (code: string) => void;
  onTrackChange: (track: "all" | CourseTrack) => void;
  onExamChange: (exam: ExamFilterValue) => void;
  onToggleHideNotOffered: () => void;
  onResetFilters: () => void;
}

type SuggestionItem =
  | { kind: "course"; course: CourseInfo }
  | { kind: "term"; term: TermInfo };

const ALL_SEASONS: TermSeason[] = ["Jan", "May", "Sep"];

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <span className="font-semibold text-indigo-600 dark:text-indigo-300">
        {text.slice(idx, idx + q.length)}
      </span>
      {text.slice(idx + q.length)}
    </>
  );
}

export function FilterBar({
  searchRef,
  searchQuery,
  selectedYear,
  selectedTerm,
  selectedSubject,
  selectedTrack,
  selectedExam,
  hideNotOffered,
  hasActiveFilters,
  onSearchChange,
  onYearChange,
  onTermChange,
  onSelectYearTerm,
  onSubjectChange,
  onTrackChange,
  onExamChange,
  onToggleHideNotOffered,
  onResetFilters,
}: FilterBarProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);

  const availableTermsForYear: TermSeason[] =
    selectedYear === "all"
      ? ALL_SEASONS
      : TERMS.filter((t) => t.year === selectedYear)
          .map((t) => t.term)
          .sort((a, b) => ALL_SEASONS.indexOf(a) - ALL_SEASONS.indexOf(b));

  const subjectOptions = useMemo<GlassSelectOption[]>(() => {
    const dsCourses = COURSES.filter((c) => c.track === "Data Science");
    const progCourses = COURSES.filter((c) => c.track === "Programming");
    return [
      { value: "all", label: "All Subjects (13 Courses)" },
      ...dsCourses.map((c) => ({
        value: c.code,
        label: c.name,
        code: c.code,
        codeTone: "indigo" as const,
        group: "Data Science",
      })),
      ...progCourses.map((c) => ({
        value: c.code,
        label: c.name,
        code: c.code,
        codeTone: "teal" as const,
        group: "Programming",
      })),
    ];
  }, []);

  const yearOptions = useMemo<GlassSelectOption[]>(
    () => [
      { value: "all", label: "All Years (2021–2026)" },
      ...YEARS.map((y) => ({
        value: String(y),
        label: y === 2026 ? `${y} (Latest)` : y === 2021 ? `${y} (Sep only)` : String(y),
        hint: y === 2021 ? "1 term" : "3 terms",
      })),
    ],
    []
  );

  const examOptions = useMemo<GlassSelectOption[]>(
    () => [
      { value: "all", label: "All Exams (Q1, Q2, ET FN/AN)" },
      { value: "q1", label: "Quiz 1" },
      { value: "q2", label: "Quiz 2" },
      { value: "q3", label: "Quiz 3", hint: "Sep 2021 only" },
      { value: "fn", label: "End-Term Forenoon (FN)" },
      { value: "an", label: "End-Term Afternoon (AN)" },
    ],
    []
  );

  // Live autocomplete suggestions for subjects & terms
  const suggestions = useMemo<SuggestionItem[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const matchedCourses: SuggestionItem[] = COURSES.filter((course) => {
      const hay = `${course.name} ${course.code} ${course.shortName} ${course.track}`.toLowerCase();
      return hay.includes(q);
    }).map((course) => ({ kind: "course", course }));

    const matchedTerms: SuggestionItem[] = TERMS.filter((term) => {
      const hay = `${term.label} ${term.year} ${term.termCode}`.toLowerCase();
      return hay.includes(q);
    })
      .slice(0, 4)
      .map((term) => ({ kind: "term", term }));

    return [...matchedCourses, ...matchedTerms].slice(0, 8);
  }, [searchQuery]);

  const showDropdown = isSearchFocused && searchQuery.trim().length > 0;

  // Reset highlighted index when suggestions list changes
  useEffect(() => {
    setHighlightedIdx(0);
  }, [searchQuery]);

  // Close suggestions dropdown on outside click
  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  const applySuggestion = (item: SuggestionItem) => {
    if (item.kind === "course") {
      onSubjectChange(item.course.code);
      onSearchChange("");
    } else {
      onSelectYearTerm(item.term.year, item.term.term);
      onSearchChange("");
    }
    setIsSearchFocused(false);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown || suggestions.length === 0) {
      if (e.key === "Escape") {
        setIsSearchFocused(false);
        searchRef.current?.blur();
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = suggestions[highlightedIdx];
      if (target) applySuggestion(target);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setIsSearchFocused(false);
    }
  };

  return (
    <section
      aria-label="Filter question papers"
      className="relative z-20 rounded-2xl p-4 sm:p-5"
    >
      {/* Dedicated backdrop layer so child dropdowns can independently apply real backdrop-blur over page content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-2xl border border-white/90 bg-white/78 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_30px_-14px_rgba(79,70,229,0.14),0_2px_8px_-3px_rgba(15,23,42,0.04)] dark:border-white/[0.08] dark:bg-[#14161D]/92 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_30px_-16px_rgba(0,0,0,0.68)]"
      />
      {/* Top Row: Search with Live Suggestions + Quick Track Toggle */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div ref={searchBoxRef} className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-400" />
          <input
            ref={searchRef}
            type="text"
            role="combobox"
            aria-expanded={showDropdown}
            aria-autocomplete="list"
            aria-controls="search-suggestions-listbox"
            value={searchQuery}
            onFocus={() => setIsSearchFocused(true)}
            onChange={(e) => {
              onSearchChange(e.target.value);
              setIsSearchFocused(true);
            }}
            onKeyDown={handleSearchKeyDown}
            placeholder="Search subject, course code (CS2004, MLF, DBMS), or term..."
            aria-label="Search question papers"
            className="h-11 w-full rounded-xl border border-white/80 bg-white/65 pl-10 pr-16 text-sm text-slate-900 placeholder:text-slate-400 shadow-[inset_0_1px_2px_rgba(15,23,42,0.03)] transition-colors focus:border-indigo-400/80 focus:bg-white/95 focus:outline-none focus:ring-2 focus:ring-indigo-500/15 dark:border-white/[0.09] dark:bg-[#0D0E13] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:shadow-none dark:focus:border-white/[0.24] dark:focus:bg-[#101218] dark:focus:ring-white/[0.06]"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => {
                onSearchChange("");
                searchRef.current?.focus();
              }}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-white/80 hover:text-slate-700 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-white/85 bg-white/75 px-1.5 py-0.5 font-mono text-[11px] text-slate-400 shadow-xs sm:inline-block dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-zinc-400">
              /
            </kbd>
          )}

          {/* Live Subject & Term Suggestions Dropdown */}
          <AnimatePresence>
            {showDropdown && (
              <motion.div
                id="search-suggestions-listbox"
                role="listbox"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.14, ease: "easeOut" }}
                className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-2xl border border-white/95 bg-white/95 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_24px_52px_-14px_rgba(15,23,42,0.22),0_4px_14px_-4px_rgba(79,70,229,0.12)] backdrop-blur-md dark:border-white/[0.12] dark:bg-[#171921]/98 dark:shadow-[0_24px_56px_-12px_rgba(0,0,0,0.88)]"
              >
                {suggestions.length === 0 ? (
                  <div className="px-4 py-3 text-xs text-slate-500 dark:text-zinc-400">
                    No direct subject or term match for{" "}
                    <span className="font-semibold text-slate-800 dark:text-zinc-200">
                      &ldquo;{searchQuery}&rdquo;
                    </span>{" "}
                    — showing live filtered results below.
                  </div>
                ) : (
                  <div className="max-h-72 overflow-y-auto p-1.5">
                    <div className="px-2.5 pb-1 pt-1 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                      Suggestions
                    </div>
                    {suggestions.map((item, idx) => {
                      const isActive = idx === highlightedIdx;
                      if (item.kind === "course") {
                        const isDS = item.course.track === "Data Science";
                        return (
                          <button
                            key={`course-${item.course.code}`}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => setHighlightedIdx(idx)}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              applySuggestion(item);
                            }}
                            className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-all duration-150 ease-out active:scale-[0.99] ${
                              isActive
                                ? "bg-slate-900/[0.065] shadow-[inset_0_0_0_1px_rgba(15,23,42,0.05)] dark:bg-white/[0.08] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
                                : "hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.05]"
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                                  isDS
                                    ? "bg-indigo-100/80 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300"
                                    : "bg-teal-100/80 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300"
                                }`}
                              >
                                <BookOpen className="h-4 w-4" />
                              </span>
                              <div className="min-w-0">
                                <div className="truncate text-sm font-medium text-slate-900 dark:text-zinc-100">
                                  <HighlightMatch text={item.course.name} query={searchQuery} />
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400">
                                  <span
                                    className={`font-mono text-[11px] font-semibold ${
                                      isDS
                                        ? "text-indigo-600 dark:text-indigo-300"
                                        : "text-teal-600 dark:text-teal-300"
                                    }`}
                                  >
                                    <HighlightMatch text={item.course.code} query={searchQuery} />
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{item.course.shortName}</span>
                                  <span aria-hidden="true">·</span>
                                  <span>{item.course.track}</span>
                                </div>
                              </div>
                            </div>
                            <ArrowRight
                              aria-hidden="true"
                              className={`h-3.5 w-3.5 shrink-0 transition-all duration-150 ease-out ${
                                isActive
                                  ? "translate-x-0 text-indigo-600 opacity-100 dark:text-indigo-300"
                                  : "-translate-x-1 text-slate-400 opacity-0 dark:text-zinc-500"
                              }`}
                            />
                          </button>
                        );
                      }

                      return (
                        <button
                          key={`term-${item.term.id}`}
                          type="button"
                          role="option"
                          aria-selected={isActive}
                          onMouseEnter={() => setHighlightedIdx(idx)}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            applySuggestion(item);
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-all duration-150 ease-out active:scale-[0.99] ${
                            isActive
                              ? "bg-slate-900/[0.065] shadow-[inset_0_0_0_1px_rgba(15,23,42,0.05)] dark:bg-white/[0.08] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
                              : "hover:bg-slate-900/[0.05] dark:hover:bg-white/[0.05]"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100/80 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300">
                              <Calendar className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-sm font-medium text-slate-900 dark:text-zinc-100">
                                <HighlightMatch text={item.term.label} query={searchQuery} />
                              </div>
                              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400">
                                <span className="font-mono text-[11px]">
                                  {item.term.year} {item.term.termCode}
                                </span>
                                {item.term.isUpcoming && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-indigo-500 dark:text-indigo-300">
                                      Updating
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                          <ArrowRight
                            aria-hidden="true"
                            className={`h-3.5 w-3.5 shrink-0 transition-all duration-150 ease-out ${
                              isActive
                                ? "translate-x-0 text-indigo-600 opacity-100 dark:text-indigo-300"
                                : "-translate-x-1 text-slate-400 opacity-0 dark:text-zinc-500"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Track segmented control */}
        <div
          role="group"
          aria-label="Filter by course track"
          className="relative grid grid-cols-3 rounded-xl border border-white/75 bg-slate-900/[0.045] p-1 text-xs font-medium dark:border-white/[0.09] dark:bg-[#0D0E13] md:w-auto md:shrink-0"
        >
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{
              x: `${Math.max(0, TRACK_OPTIONS.indexOf(selectedTrack)) * 100}%`,
            }}
            transition={SNAPPY_SLIDE_SPRING}
            className="pointer-events-none absolute inset-y-1 left-1 z-0 w-[calc((100%-8px)/3)] rounded-lg bg-white/95 shadow-[0_2px_8px_-2px_rgba(79,70,229,0.2),0_1px_2px_rgba(15,23,42,0.04)] dark:bg-[#232631] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          />
          {TRACK_OPTIONS.map((track) => {
            const active = selectedTrack === track;
            return (
              <button
                key={track}
                type="button"
                aria-pressed={active}
                onClick={() => onTrackChange(track)}
                className={`relative z-10 cursor-pointer rounded-lg px-3 py-2 transition-colors duration-150 ${
                  active
                    ? "text-indigo-700 dark:text-white"
                    : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                {track === "all" ? "All Tracks" : track}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter Controls Row: Subject -> Year -> Term -> Exam Type */}
      <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {/* Subject select */}
        <GlassSelect
          id="filter-subject"
          label="Subject"
          value={selectedSubject}
          options={subjectOptions}
          onChange={onSubjectChange}
          maxMenuHeightClass="max-h-80"
        />

        {/* Year select */}
        <GlassSelect
          id="filter-year"
          label="Year"
          value={selectedYear === "all" ? "all" : String(selectedYear)}
          options={yearOptions}
          onChange={(val) => onYearChange(val === "all" ? "all" : Number(val))}
        />

        {/* Cascading Term filter */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
            Term {selectedYear !== "all" ? `in ${selectedYear}` : "(Season)"}
          </label>
          <div
            role="group"
            aria-label="Filter by term"
            className="relative grid h-10 grid-cols-4 items-center rounded-xl border border-white/75 bg-slate-900/[0.045] p-1 text-xs font-medium dark:border-white/[0.09] dark:bg-[#0D0E13]"
          >
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{
                x: `${
                  (selectedTerm === "all"
                    ? 0
                    : Math.max(0, ALL_SEASONS.indexOf(selectedTerm) + 1)) * 100
                }%`,
              }}
              transition={SNAPPY_SLIDE_SPRING}
              className="pointer-events-none absolute inset-y-1 left-1 z-0 w-[calc((100%-8px)/4)] rounded-lg bg-white/95 shadow-[0_2px_8px_-2px_rgba(79,70,229,0.2),0_1px_2px_rgba(15,23,42,0.04)] dark:bg-[#232631] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
            />
            <button
              type="button"
              aria-pressed={selectedTerm === "all"}
              onClick={() => onTermChange("all")}
              className={`relative z-10 flex h-full cursor-pointer items-center justify-center rounded-lg transition-colors ${
                selectedTerm === "all"
                  ? "text-indigo-700 dark:text-white"
                  : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              All
            </button>
            {ALL_SEASONS.map((season) => {
              const supported = availableTermsForYear.includes(season);
              const active = selectedTerm === season;
              return (
                <button
                  key={season}
                  type="button"
                  disabled={!supported}
                  aria-pressed={active}
                  onClick={() => onTermChange(season)}
                  title={
                    supported
                      ? selectedYear === "all"
                        ? `Filter all ${season} terms`
                        : `Filter ${season} ${selectedYear}`
                      : `No ${season} term in ${selectedYear}`
                  }
                  className={`relative z-10 flex h-full items-center justify-center rounded-lg transition-colors ${
                    !supported
                      ? "cursor-not-allowed text-slate-300 dark:text-zinc-700"
                      : active
                      ? "cursor-pointer text-indigo-700 dark:text-white"
                      : "cursor-pointer text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {season}
                </button>
              );
            })}
          </div>
        </div>

        {/* Exam Type select */}
        <GlassSelect
          id="filter-exam"
          label="Exam Type"
          value={selectedExam}
          options={examOptions}
          onChange={(val) => onExamChange(val as ExamFilterValue)}
          align="right"
        />
      </div>

      {/* Bottom utility strip */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/[0.06] pt-3 dark:border-white/[0.08]">
        <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-600 select-none dark:text-zinc-300">
            <input
              type="checkbox"
              checked={hideNotOffered}
              onChange={onToggleHideNotOffered}
              className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500/30 dark:border-white/20 dark:bg-[#0D0E13]"
            />
            <span>Hide courses not offered in a term</span>
          </label>

          <div className="flex items-center gap-3 text-xs">
            <span className="hidden items-center gap-1.5 text-slate-400 sm:inline-flex dark:text-zinc-500">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>OPPE columns excluded</span>
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-indigo-200/70 bg-white/85 px-2.5 py-1.5 font-semibold text-indigo-700 shadow-xs transition-colors hover:bg-white dark:border-white/[0.12] dark:bg-[#1E202A] dark:text-zinc-200 dark:shadow-none dark:hover:border-white/[0.2] dark:hover:bg-[#252834] dark:hover:text-white"
              >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset filters
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
