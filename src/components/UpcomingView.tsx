import {
  ArrowLeft,
  Bell,
  Bug,
  Code2,
  Database,
  FilePlus2,
  Lightbulb,
  MessageSquarePlus,
  Users,
} from "lucide-react";

interface UpcomingViewProps {
  mode: "community" | "contribute";
  onBrowsePapers: () => void;
}

export function UpcomingView({ mode, onBrowsePapers }: UpcomingViewProps) {
  const isCommunity = mode === "community";
  const HeaderIcon = isCommunity ? Users : MessageSquarePlus;

  const highlights = isCommunity
    ? [
        {
          icon: Database,
          tone: "text-indigo-600 dark:text-indigo-300",
          title: "Data Science Groups",
          description:
            "7 subject-wise WhatsApp communities covering MLF, MLT, MLP, BDM, BA, TDS, and Deep Learning & GenAI.",
        },
        {
          icon: Code2,
          tone: "text-teal-600 dark:text-teal-300",
          title: "Programming Groups",
          description:
            "6 focused course communities for DBMS, PDSA, Java, System Commands, and Modern App Dev I & II.",
        },
        {
          icon: Bell,
          tone: "text-violet-600 dark:text-violet-300",
          title: "Term Paper Alerts",
          description:
            "Get notified right away when Sep 2026 and upcoming term question papers are added to the archive.",
        },
      ]
    : [
        {
          icon: FilePlus2,
          tone: "text-indigo-600 dark:text-indigo-300",
          title: "Submit a Question Paper",
          description:
            "Select the subject, year, term, and exam slot to share a Google Drive link for missing or newly held exams.",
        },
        {
          icon: Bug,
          tone: "text-rose-600 dark:text-rose-300",
          title: "Report an Issue",
          description:
            "Flag broken Drive links, mislabeled papers, or site bugs with a screenshot so they can be fixed quickly.",
        },
        {
          icon: Lightbulb,
          tone: "text-teal-600 dark:text-teal-300",
          title: "Share Suggestions",
          description:
            "Recommend new filters, study tools, or Degree-level additions to help shape what comes next on PYQ Hub.",
        },
      ];

  return (
    <div className="rounded-2xl border border-white/85 bg-white/62 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.94),0_14px_34px_-14px_rgba(79,70,229,0.16),0_2px_8px_-3px_rgba(15,23,42,0.04)] backdrop-blur-2xl backdrop-saturate-150 dark:border-white/[0.08] dark:bg-[#14161D] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_14px_34px_-16px_rgba(0,0,0,0.7)] sm:p-8">
      {/* Top Hero Area */}
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-indigo-200/75 bg-white/75 text-indigo-600 shadow-xs dark:border-white/[0.1] dark:bg-[#1E202A] dark:text-indigo-300 dark:shadow-none">
            <HeaderIcon className="h-5 w-5" />
          </div>
          <div className="text-xs font-semibold tracking-wide text-indigo-600 dark:text-indigo-300">
            Coming Soon · PYQ Hub
          </div>
        </div>

        <h2 className="mt-4 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
          {isCommunity
            ? "Subject-wise WhatsApp communities are on the way"
            : "Paper submission & feedback form is almost ready"}
        </h2>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
          {isCommunity
            ? "We're setting up organized, subject-wise WhatsApp communities for IITM BS Diploma students so you can discuss past papers, clear doubts before quizzes and end-terms, and stay updated whenever new papers drop."
            : "We're connecting a quick Google Form here so any student can submit newly held term question papers, report broken links with a screenshot, or share ideas to improve PYQ Hub."}
        </p>
      </div>

      {/* Divider */}
      <div className="my-6 h-px bg-slate-900/[0.06] dark:bg-white/[0.08]" />

      {/* 3-Column Feature Preview */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {highlights.map((item) => {
          const ItemIcon = item.icon;
          return (
            <div key={item.title} className="space-y-2">
              <div className={`inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-zinc-100`}>
                <ItemIcon className={`h-4 w-4 shrink-0 ${item.tone}`} />
                <span>{item.title}</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Footer CTA */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-900/[0.06] pt-5 dark:border-white/[0.08]">
        <p className="text-xs text-slate-500 dark:text-zinc-400">
          {isCommunity
            ? "Invite links will appear right here once the subject groups are finalized."
            : "Submissions will open via Google Forms shortly—stay tuned."}
        </p>
        <button
          type="button"
          onClick={onBrowsePapers}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-indigo-500 to-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_8px_20px_-6px_rgba(79,70,229,0.45)] transition-all hover:from-indigo-500 hover:to-indigo-700 dark:bg-[#5B63F6] dark:bg-none dark:text-white dark:shadow-[0_4px_14px_-2px_rgba(91,99,246,0.45)] dark:hover:bg-indigo-500"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Question Papers</span>
        </button>
      </div>
    </div>
  );
}
