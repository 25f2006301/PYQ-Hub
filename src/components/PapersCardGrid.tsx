import { memo } from "react";
import { motion } from "motion/react";
import { ArrowRight, Calendar, CheckCircle2 } from "lucide-react";
import {
  COURSE_MAP,
  TERM_MAP,
  type ExamSlotKey,
  type PyqRecord,
} from "../data/pyqData";
import { makePaperKey } from "../hooks/useStudyProgress";
import type { ExamFilterValue } from "./FilterBar";
import { PaperSlotCell } from "./PaperSlotCell";

interface PapersCardGridProps {
  records: PyqRecord[];
  selectedExam: ExamFilterValue;
  bookmarks: Set<string>;
  solved: Set<string>;
  onToggleBookmark: (paperKey: string) => void;
  onToggleSolved: (paperKey: string) => void;
  onSelectSubject: (courseCode: string) => void;
}

const CARD_BASE_CLASS =
  "flex flex-col justify-between rounded-2xl border border-white/90 bg-white/78 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_28px_-16px_rgba(79,70,229,0.14),0_2px_6px_-2px_rgba(15,23,42,0.04)] transition-colors duration-150 [contain:layout_style] hover:border-white hover:bg-white/90 dark:border-white/[0.08] dark:bg-[#14161D]/92 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_28px_-16px_rgba(0,0,0,0.65)] dark:hover:border-white/[0.15] dark:hover:bg-[#161820] sm:p-5";

export const PapersCardGrid = memo(function PapersCardGrid({
  records,
  selectedExam,
  bookmarks,
  solved,
  onToggleBookmark,
  onToggleSolved,
  onSelectSubject,
}: PapersCardGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {records.map((record, index) => {
        const course = COURSE_MAP[record.courseCode];
        const term = TERM_MAP[record.termId];
        const isDS = course.track === "Data Science";

        const slots: ExamSlotKey[] =
          selectedExam === "all"
            ? record.papers.q3
              ? ["q1", "q2", "q3", "fn", "an"]
              : ["q1", "q2", "fn", "an"]
            : [selectedExam];

        let availableCount = 0;
        let solvedCount = 0;
        for (const slot of slots) {
          const entry = record.papers[slot];
          if (entry?.status === "available") {
            availableCount += 1;
            if (solved.has(makePaperKey(record.id, slot))) {
              solvedCount += 1;
            }
          }
        }
        const allPracticed = availableCount > 0 && solvedCount === availableCount;

        const cardContent = (
          <>
            {/* Card header */}
            <div className="flex items-start justify-between gap-3 border-b border-slate-900/[0.06] pb-3.5 dark:border-white/[0.07]">
              <button
                type="button"
                onClick={() => onSelectSubject(course.code)}
                className="group/title min-w-0 cursor-pointer text-left focus:outline-none"
              >
                <div className="flex items-start gap-1.5 text-[15px] font-bold leading-snug text-slate-900 transition-colors group-hover/title:text-indigo-600 dark:text-white dark:group-hover/title:text-indigo-300">
                  <span>{course.name}</span>
                  <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-indigo-500 opacity-0 transition-all group-hover/title:translate-x-0.5 group-hover/title:opacity-100 dark:text-indigo-300" />
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-slate-500 dark:text-zinc-400">
                  <span
                    className={`font-mono text-[11.5px] font-semibold ${
                      isDS
                        ? "text-indigo-600 dark:text-indigo-300"
                        : "text-teal-600 dark:text-teal-300"
                    }`}
                  >
                    {course.code}
                  </span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-zinc-600">
                    ·
                  </span>
                  <span>{course.track}</span>
                </div>
              </button>

              <div className="shrink-0 text-right">
                <div className="inline-flex items-center gap-1 text-sm font-bold text-slate-800 tabular-nums dark:text-zinc-100">
                  <Calendar className="h-3.5 w-3.5 text-slate-400 dark:text-zinc-400" />
                  <span>{term.label}</span>
                </div>
                <div className="mt-0.5 flex items-center justify-end gap-1.5 font-mono text-[11px] text-slate-400 dark:text-zinc-400">
                  {term.isUpcoming ? (
                    <span className="font-sans font-medium text-indigo-600 dark:text-indigo-300">
                      Updating
                    </span>
                  ) : (
                    <>
                      <span>{term.termCode}</span>
                      {availableCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`inline-flex items-center gap-0.5 tabular-nums ${
                              allPracticed ? "font-semibold text-emerald-600 dark:text-emerald-400" : ""
                            }`}
                          >
                            {allPracticed && <CheckCircle2 className="h-3 w-3" />}
                            {solvedCount}/{availableCount}
                          </span>
                        </>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Exam slot tiles */}
            <div
              className={`mt-3.5 grid gap-2.5 ${
                slots.length === 1 ? "grid-cols-1" : "grid-cols-2"
              }`}
            >
              {slots.map((slot) => {
                const entry =
                  record.papers[slot] ?? {
                    status: "no_exam" as const,
                    label: slot === "q3" ? "No Quiz 3" : "Not applicable",
                  };
                const paperKey = makePaperKey(record.id, slot);
                return (
                  <PaperSlotCell
                    key={slot}
                    recordId={record.id}
                    slot={slot}
                    paper={entry}
                    isBookmarked={bookmarks.has(paperKey)}
                    isSolved={solved.has(paperKey)}
                    onToggleBookmark={onToggleBookmark}
                    onToggleSolved={onToggleSolved}
                    variant="card"
                  />
                );
              })}
            </div>
          </>
        );

        if (index >= 12) {
          return (
            <article
              key={record.id}
              className={`${CARD_BASE_CLASS} [content-visibility:auto] [contain-intrinsic-size:auto_230px]`}
            >
              {cardContent}
            </article>
          );
        }

        return (
          <motion.article
            key={record.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.16,
              delay: Math.min(index * 0.014, 0.14),
              ease: "easeOut",
            }}
            className={CARD_BASE_CLASS}
          >
            {cardContent}
          </motion.article>
        );
      })}
    </div>
  );
});
