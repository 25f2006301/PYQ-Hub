import { useMemo } from "react";
import { motion } from "motion/react";
import { ArrowRight, Code2, Database } from "lucide-react";
import { COURSES, PYQ_RECORDS, type CourseTrack, type ExamSlotKey } from "../data/pyqData";
import { makePaperKey } from "../hooks/useStudyProgress";

interface SubjectsDirectoryProps {
  solved: Set<string>;
  onSelectSubject: (courseCode: string) => void;
}

const ALL_SLOTS: ExamSlotKey[] = ["q1", "q2", "q3", "fn", "an"];

export function SubjectsDirectory({ solved, onSelectSubject }: SubjectsDirectoryProps) {
  const courseStats = useMemo(() => {
    const map: Record<
      string,
      { availableCount: number; toBeAddedCount: number; solvedCount: number; termCount: number }
    > = {};

    for (const course of COURSES) {
      map[course.code] = {
        availableCount: 0,
        toBeAddedCount: 0,
        solvedCount: 0,
        termCount: 0,
      };
    }

    for (const record of PYQ_RECORDS) {
      const stat = map[record.courseCode];
      if (!stat) continue;
      let hasAnyContent = false;
      for (const slot of ALL_SLOTS) {
        const paper = record.papers[slot];
        if (!paper) continue;
        if (paper.status === "available") {
          stat.availableCount += 1;
          hasAnyContent = true;
          if (solved.has(makePaperKey(record.id, slot))) {
            stat.solvedCount += 1;
          }
        } else if (paper.status === "to_be_added") {
          stat.toBeAddedCount += 1;
          hasAnyContent = true;
        }
      }
      if (hasAnyContent) {
        stat.termCount += 1;
      }
    }
    return map;
  }, [solved]);

  const sections: { track: CourseTrack; title: string; subtitle: string }[] = [
    {
      track: "Data Science",
      title: "Diploma in Data Science",
      subtitle: "7 core subjects including ML, Business Analytics, TDS, and Deep Learning & GenAI",
    },
    {
      track: "Programming",
      title: "Diploma in Programming",
      subtitle: "6 core subjects covering DBMS, PDSA, Java, System Commands, and MAD I & II",
    },
  ];

  return (
    <div className="space-y-8">
      {sections.map((section) => {
        const items = COURSES.filter((c) => c.track === section.track);
        const isDS = section.track === "Data Science";
        const TrackIcon = isDS ? Database : Code2;

        return (
          <section key={section.track} className="space-y-3.5">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl border backdrop-blur-md ${
                  isDS
                    ? "border-indigo-200/70 bg-white/70 text-indigo-600 shadow-xs dark:border-white/[0.09] dark:bg-[#1A1C24] dark:text-[#A5B4FC] dark:shadow-none"
                    : "border-teal-200/70 bg-white/70 text-teal-600 shadow-xs dark:border-white/[0.09] dark:bg-[#1A1C24] dark:text-[#5EEAD4] dark:shadow-none"
                }`}
              >
                <TrackIcon className="h-4.5 w-4.5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-zinc-100">
                  {section.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-zinc-400">{section.subtitle}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((course, idx) => {
                const stat = courseStats[course.code];
                const pct =
                  stat.availableCount > 0
                    ? Math.round((stat.solvedCount / stat.availableCount) * 100)
                    : 0;

                return (
                  <motion.button
                    key={course.code}
                    type="button"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18, delay: idx * 0.025 }}
                    onClick={() => onSelectSubject(course.code)}
                    className={`group flex flex-col justify-between rounded-2xl border border-white/85 bg-white/62 p-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.94),0_12px_30px_-14px_rgba(79,70,229,0.16),0_2px_6px_-2px_rgba(15,23,42,0.04)] backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/78 focus:outline-none focus:ring-2 dark:border-white/[0.08] dark:bg-[#14161D] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_14px_34px_-16px_rgba(0,0,0,0.7)] dark:hover:bg-[#171922] ${
                      isDS
                        ? "hover:border-indigo-300/90 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.98),0_16px_36px_-14px_rgba(79,70,229,0.24)] focus:ring-indigo-500/20 dark:hover:border-[#818CF8]/55 dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_38px_-14px_rgba(99,102,241,0.22)]"
                        : "hover:border-teal-300/90 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.98),0_16px_36px_-14px_rgba(13,148,136,0.22)] focus:ring-teal-500/20 dark:hover:border-[#2DD4BF]/55 dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_38px_-14px_rgba(45,212,191,0.2)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            isDS
                              ? "text-indigo-600 dark:text-indigo-300"
                              : "text-teal-600 dark:text-teal-300"
                          }`}
                        >
                          {course.code}
                        </span>
                        <span className="font-mono text-[11px] text-slate-400 dark:text-zinc-500">
                          {course.shortName}
                        </span>
                      </div>

                      <h3
                        className={`mt-2 font-display text-[15px] font-bold leading-snug text-slate-900 transition-colors dark:text-zinc-100 ${
                          isDS
                            ? "group-hover:text-indigo-700 dark:group-hover:text-indigo-300"
                            : "group-hover:text-teal-700 dark:group-hover:text-teal-300"
                        }`}
                      >
                        {course.name}
                      </h3>

                      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums dark:text-zinc-400">
                        <span>
                          <strong className="font-semibold text-slate-800 dark:text-zinc-200">
                            {stat.availableCount}
                          </strong>{" "}
                          PDFs
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{stat.termCount} terms</span>
                        {stat.toBeAddedCount > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-indigo-500 dark:text-indigo-300">
                              {stat.toBeAddedCount} upcoming
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 border-t border-slate-900/[0.06] pt-3 dark:border-white/[0.08]">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 tabular-nums dark:text-zinc-400">
                        <span>
                          Practiced {stat.solvedCount}/{stat.availableCount}
                        </span>
                        <span
                          className={`flex items-center gap-1 font-semibold transition-transform group-hover:translate-x-0.5 ${
                            isDS
                              ? "text-indigo-600 dark:text-indigo-300"
                              : "text-teal-600 dark:text-teal-300"
                          }`}
                        >
                          View papers
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-900/[0.06] dark:bg-white/[0.08]">
                        <div
                          className="h-full rounded-full bg-emerald-500 transition-all duration-300 dark:bg-emerald-400"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
