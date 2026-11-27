import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  FileText,
  Trash2,
} from "lucide-react";
import {
  COURSE_MAP,
  EXAM_SLOT_LABELS,
  PYQ_RECORDS,
  TERM_MAP,
  type ExamSlotKey,
  type PaperEntry,
} from "../data/pyqData";
import { makePaperKey } from "../hooks/useStudyProgress";

interface SavedViewProps {
  bookmarks: Set<string>;
  solved: Set<string>;
  onToggleBookmark: (paperKey: string) => void;
  onToggleSolved: (paperKey: string) => void;
  onClearBookmarks: () => void;
  onClearSolved: () => void;
  onBrowsePapers: () => void;
}

interface FlatPaperItem {
  key: string;
  courseCode: string;
  courseName: string;
  track: string;
  termLabel: string;
  slot: ExamSlotKey;
  paper: PaperEntry;
}

const ALL_SLOTS: ExamSlotKey[] = ["q1", "q2", "q3", "fn", "an"];

export function SavedView({
  bookmarks,
  solved,
  onToggleBookmark,
  onToggleSolved,
  onClearBookmarks,
  onClearSolved,
  onBrowsePapers,
}: SavedViewProps) {
  const [activeTab, setActiveTab] = useState<"bookmarks" | "solved">("bookmarks");

  const { bookmarkedItems, solvedItems } = useMemo(() => {
    const bm: FlatPaperItem[] = [];
    const sv: FlatPaperItem[] = [];

    for (const record of PYQ_RECORDS) {
      const course = COURSE_MAP[record.courseCode];
      const term = TERM_MAP[record.termId];
      for (const slot of ALL_SLOTS) {
        const paper = record.papers[slot];
        if (!paper || paper.status !== "available") continue;
        const key = makePaperKey(record.id, slot);
        const item: FlatPaperItem = {
          key,
          courseCode: course.code,
          courseName: course.name,
          track: course.track,
          termLabel: term.label,
          slot,
          paper,
        };
        if (bookmarks.has(key)) bm.push(item);
        if (solved.has(key)) sv.push(item);
      }
    }
    return { bookmarkedItems: bm, solvedItems: sv };
  }, [bookmarks, solved]);

  const items = activeTab === "bookmarks" ? bookmarkedItems : solvedItems;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/85 bg-white/62 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.94),0_12px_30px_-14px_rgba(79,70,229,0.16)] backdrop-blur-xl backdrop-saturate-150 dark:border-white/[0.08] dark:bg-[#14161D] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_14px_34px_-16px_rgba(0,0,0,0.7)]">
        <div
          role="tablist"
          aria-label="Saved papers view"
          className="flex rounded-xl border border-white/75 bg-slate-900/[0.045] p-1 text-xs font-medium backdrop-blur-md dark:border-white/[0.09] dark:bg-[#0D0E13]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "bookmarks"}
            onClick={() => setActiveTab("bookmarks")}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 transition-all ${
              activeTab === "bookmarks"
                ? "bg-white/95 text-indigo-700 shadow-[0_2px_8px_-2px_rgba(79,70,229,0.2)] dark:bg-[#232631] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>Bookmarked</span>
            <span className="font-mono text-[11px] opacity-70 tabular-nums">
              {bookmarkedItems.length}
            </span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "solved"}
            onClick={() => setActiveTab("solved")}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 transition-all ${
              activeTab === "solved"
                ? "bg-white/95 text-emerald-700 shadow-[0_2px_8px_-2px_rgba(16,185,129,0.2)] dark:bg-[#232631] dark:text-emerald-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>Practiced</span>
            <span className="font-mono text-[11px] opacity-70 tabular-nums">
              {solvedItems.length}
            </span>
          </button>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={activeTab === "bookmarks" ? onClearBookmarks : onClearSolved}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:text-zinc-400 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear {activeTab === "bookmarks" ? "bookmarks" : "practiced list"}
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-indigo-200/85 bg-white/55 px-6 py-14 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl dark:border-white/[0.12] dark:bg-[#14161D] dark:shadow-none">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-200/70 bg-white/75 text-indigo-600 shadow-xs backdrop-blur-md dark:border-white/[0.1] dark:bg-[#1E202A] dark:text-[#A5B4FC] dark:shadow-none">
            {activeTab === "bookmarks" ? (
              <Bookmark className="h-5 w-5" />
            ) : (
              <CheckCircle2 className="h-5 w-5" />
            )}
          </div>
          <h3 className="mt-4 font-display text-base font-bold text-slate-900 dark:text-zinc-100">
            {activeTab === "bookmarks" ? "No bookmarked papers yet" : "No practiced papers tracked yet"}
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-zinc-400">
            {activeTab === "bookmarks"
              ? "Click the bookmark icon on any question paper to pin it here for quick revision before exams."
              : "Check off papers as you solve them to keep track of your preparation progress across subjects."}
          </p>
          <button
            type="button"
            onClick={onBrowsePapers}
            className="mt-5 rounded-xl bg-gradient-to-b from-indigo-500 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_20px_-6px_rgba(79,70,229,0.45)] transition-all hover:from-indigo-500 hover:to-indigo-700 dark:bg-gradient-to-b dark:from-[#6366F1] dark:to-[#4F46E5] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_22px_-6px_rgba(99,102,241,0.45)] dark:hover:from-[#818CF8] dark:hover:to-[#4F46E5]"
          >
            Browse Question Papers
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {items.map((item) => {
            const isBookmarked = bookmarks.has(item.key);
            const isSolved = solved.has(item.key);
            return (
              <div
                key={item.key}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/85 bg-white/62 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.94),0_12px_30px_-14px_rgba(79,70,229,0.16)] backdrop-blur-xl backdrop-saturate-150 transition-all hover:border-white hover:bg-white/78 dark:border-white/[0.08] dark:bg-[#14161D] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_14px_34px_-16px_rgba(0,0,0,0.7)] dark:hover:border-white/[0.16] dark:hover:bg-[#171922]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-500 dark:text-zinc-400">
                    <span className="font-mono font-semibold text-indigo-600 dark:text-indigo-300">
                      {item.courseCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-slate-700 dark:text-zinc-200">
                      {item.termLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{EXAM_SLOT_LABELS[item.slot].full}</span>
                  </div>
                  <div className="mt-1 truncate font-display text-sm font-bold text-slate-900 dark:text-zinc-100">
                    {item.courseName}
                  </div>
                  <a
                    href={item.paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-300 dark:hover:text-indigo-200"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Open PDF</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onToggleSolved(item.key)}
                    title={isSolved ? "Unmark practiced" : "Mark as practiced"}
                    aria-label={isSolved ? "Unmark practiced" : "Mark as practiced"}
                    className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                      isSolved
                        ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100 dark:bg-emerald-400/15 dark:text-emerald-300 dark:hover:bg-emerald-400/25"
                        : "text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-zinc-100"
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(item.key)}
                    title={isBookmarked ? "Remove bookmark" : "Bookmark paper"}
                    aria-label={isBookmarked ? "Remove bookmark" : "Bookmark paper"}
                    className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                      isBookmarked
                        ? "bg-indigo-50 text-indigo-600 hover:bg-indigo-100 dark:bg-indigo-400/15 dark:text-indigo-300 dark:hover:bg-indigo-400/25"
                        : "text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-zinc-100"
                    }`}
                  >
                    <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
