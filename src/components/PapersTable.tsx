import { memo, useMemo } from "react";
import { motion } from "motion/react";
import { ArrowRight, Calendar, CheckCircle2, Clock } from "lucide-react";
import {
  COURSE_MAP,
  TERM_MAP,
  type ExamSlotKey,
  type PyqRecord,
} from "../data/pyqData";
import { makePaperKey } from "../hooks/useStudyProgress";
import type { ExamFilterValue } from "./FilterBar";
import { PaperSlotCell } from "./PaperSlotCell";

interface PapersTableProps {
  records: PyqRecord[];
  selectedExam: ExamFilterValue;
  bookmarks: Set<string>;
  solved: Set<string>;
  onToggleBookmark: (paperKey: string) => void;
  onToggleSolved: (paperKey: string) => void;
  onSelectSubject: (courseCode: string) => void;
}

const ROW_BASE_CLASS =
  "group/row rounded-2xl border border-white/90 bg-white/78 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_28px_-16px_rgba(79,70,229,0.14),0_2px_6px_-2px_rgba(15,23,42,0.04)] transition-colors duration-150 [contain:layout_style] hover:border-white hover:bg-white/90 dark:border-white/[0.08] dark:bg-[#14161D]/94 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_28px_-16px_rgba(0,0,0,0.65)] dark:hover:border-white/[0.15] dark:hover:bg-[#161820] sm:px-5 sm:py-4";

export const PapersTable = memo(function PapersTable({
  records,
  selectedExam,
  bookmarks,
  solved,
  onToggleBookmark,
  onToggleSolved,
  onSelectSubject,
}: PapersTableProps) {
  // Group records by term while preserving sort order
  const termGroups = useMemo(() => {
    const groups: { termId: string; items: PyqRecord[] }[] = [];
    for (const record of records) {
      const last = groups[groups.length - 1];
      if (last && last.termId === record.termId) {
        last.items.push(record);
      } else {
        groups.push({ termId: record.termId, items: [record] });
      }
    }
    return groups;
  }, [records]);

  const showGroupHeaders = termGroups.length > 1;

  return (
    <div className="space-y-6">
      {termGroups.map((group, groupIndex) => {
        const groupTerm = TERM_MAP[group.termId];
        return (
          <div
            key={group.termId}
            className={`space-y-2.5 ${
              groupIndex > 0 ? "[content-visibility:auto] [contain-intrinsic-size:auto_900px]" : ""
            }`}
          >
            {showGroupHeaders && (
              <div className="flex items-center justify-between gap-3 px-1 pt-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                    {groupTerm.label}
                  </span>
                  <span className="font-mono text-xs text-slate-400 dark:text-zinc-500">
                    {groupTerm.year} {groupTerm.termCode}
                  </span>
                  {groupTerm.isUpcoming && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 dark:text-indigo-300">
                      <Clock className="h-3 w-3" />
                      Updating for future release
                    </span>
                  )}
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-indigo-200/70 via-slate-200/70 to-transparent dark:from-white/[0.12] dark:via-white/[0.06]" />
                <span className="font-mono text-[11px] text-slate-400 tabular-nums dark:text-zinc-500">
                  {group.items.length} {group.items.length === 1 ? "course" : "courses"}
                </span>
              </div>
            )}

            <div className="space-y-2.5">
              {group.items.map((record, index) => {
                const course = COURSE_MAP[record.courseCode];
                const term = TERM_MAP[record.termId];
                const isDS = course.track === "Data Science";

                const visibleSlots: ExamSlotKey[] =
                  selectedExam === "all"
                    ? record.papers.q3
                      ? ["q1", "q2", "q3", "fn", "an"]
                      : ["q1", "q2", "fn", "an"]
                    : [selectedExam];

                let availableCount = 0;
                let solvedCount = 0;
                for (const slot of visibleSlots) {
                  const entry = record.papers[slot];
                  if (entry?.status === "available") {
                    availableCount += 1;
                    if (solved.has(makePaperKey(record.id, slot))) {
                      solvedCount += 1;
                    }
                  }
                }
                const allPracticed = availableCount > 0 && solvedCount === availableCount;

                const gridColsClass =
                  visibleSlots.length === 1
                    ? "grid-cols-1 sm:max-w-xs"
                    : visibleSlots.length === 5
                    ? "grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
                    : "grid-cols-2 xl:grid-cols-4";

                const rowContent = (
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
                    {/* Left Info Block */}
                    <div className="flex shrink-0 flex-col justify-between gap-2 lg:w-[235px] xl:w-[265px]">
                      <button
                        type="button"
                        onClick={() => onSelectSubject(course.code)}
                        className="group/subj cursor-pointer text-left focus:outline-none"
                      >
                        <div className="flex items-start gap-1.5">
                          <h3 className="font-display text-[15px] font-bold leading-snug text-slate-900 transition-colors group-hover/subj:text-indigo-600 dark:text-white dark:group-hover/subj:text-indigo-300">
                            {course.name}
                          </h3>
                          <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-indigo-500 opacity-0 transition-all duration-150 group-hover/subj:translate-x-0.5 group-hover/subj:opacity-100 dark:text-indigo-300" />
                        </div>
                      </button>

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-zinc-400">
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

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 tabular-nums dark:text-zinc-200">
                          <Calendar className="h-3.5 w-3.5 text-slate-400 dark:text-zinc-400" />
                          <span>{term.label}</span>
                          <span className="font-mono text-[11px] font-normal text-slate-400 dark:text-zinc-500">
                            {term.termCode}
                          </span>
                        </span>

                        {term.isUpcoming ? (
                          <span className="text-[11px] font-medium text-indigo-600/90 dark:text-indigo-300">
                            Updating
                          </span>
                        ) : availableCount > 0 ? (
                          <span
                            className={`inline-flex items-center gap-1 font-mono text-[11px] tabular-nums ${
                              allPracticed
                                ? "font-semibold text-emerald-600 dark:text-emerald-400"
                                : "text-slate-400 dark:text-zinc-400"
                            }`}
                          >
                            {allPracticed && <CheckCircle2 className="h-3 w-3" />}
                            {solvedCount}/{availableCount} done
                          </span>
                        ) : null}
                      </div>
                    </div>

                    {/* Subtle divider on desktop */}
                    <div className="hidden h-14 w-px shrink-0 bg-slate-900/[0.07] lg:block dark:bg-white/[0.08]" />

                    {/* Right Exam Tiles Grid */}
                    <div className={`grid flex-1 gap-2.5 ${gridColsClass}`}>
                      {visibleSlots.map((slot) => {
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
                            variant="row"
                          />
                        );
                      })}
                    </div>
                  </div>
                );

                if (groupIndex > 0 || index >= 12) {
                  return (
                    <section
                      key={record.id}
                      className={`${ROW_BASE_CLASS} [content-visibility:auto] [contain-intrinsic-size:auto_116px]`}
                    >
                      {rowContent}
                    </section>
                  );
                }

                return (
                  <motion.section
                    key={record.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.16,
                      delay: Math.min(index * 0.014, 0.14),
                      ease: "easeOut",
                    }}
                    className={ROW_BASE_CLASS}
                  >
                    {rowContent}
                  </motion.section>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
});
