import { useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Minus,
  Sun,
  Sunset,
} from "lucide-react";
import type { ExamSlotKey, PaperEntry } from "../data/pyqData";
import { EXAM_SLOT_LABELS } from "../data/pyqData";
import { makePaperKey } from "../hooks/useStudyProgress";

interface PaperSlotCellProps {
  recordId: string;
  slot: ExamSlotKey;
  paper: PaperEntry;
  isBookmarked: boolean;
  isSolved: boolean;
  onToggleBookmark: (paperKey: string) => void;
  onToggleSolved: (paperKey: string) => void;
  variant?: "row" | "card";
}

function getSlotIcon(slot: ExamSlotKey) {
  if (slot === "fn") return Sun;
  if (slot === "an") return Sunset;
  return FileText;
}

function getSlotShortTitle(slot: ExamSlotKey): string {
  switch (slot) {
    case "q1":
      return "Quiz 1";
    case "q2":
      return "Quiz 2";
    case "q3":
      return "Quiz 3";
    case "fn":
      return "ET Forenoon";
    case "an":
      return "ET Afternoon";
  }
}

interface SlotThemeStyles {
  container: string;
  accentBar: string;
  label: string;
  linkText: string;
  arrowBox: string;
}

const SLOT_STYLES: Record<ExamSlotKey, SlotThemeStyles> = {
  q1: {
    container:
      "border-slate-200/85 bg-white/78 backdrop-blur-md shadow-[inset_10px_0_18px_-14px_rgba(99,102,241,0.18),0_2px_8px_-4px_rgba(15,23,42,0.06)] hover:border-indigo-300/80 hover:bg-white/95 hover:shadow-[inset_12px_0_20px_-14px_rgba(99,102,241,0.26),0_8px_18px_-10px_rgba(79,70,229,0.2)] dark:border-white/[0.07] dark:bg-[#171920] dark:shadow-[inset_10px_0_18px_-14px_rgba(129,140,248,0.22)] dark:hover:border-[#818CF8]/40 dark:hover:bg-[#1C1F28] dark:hover:shadow-[inset_12px_0_20px_-14px_rgba(129,140,248,0.3)]",
    accentBar:
      "bg-gradient-to-b from-indigo-400 to-indigo-600 dark:from-[#818CF8] dark:to-[#5B5CE6]",
    label: "text-indigo-600 dark:text-[#A5B4FC]",
    linkText:
      "text-slate-900 group-hover:text-indigo-700 dark:text-zinc-100 dark:group-hover:text-white",
    arrowBox:
      "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white dark:bg-[#818CF8]/12 dark:text-[#A5B4FC] dark:group-hover:bg-[#6366F1] dark:group-hover:text-white",
  },
  q2: {
    container:
      "border-slate-200/85 bg-white/78 backdrop-blur-md shadow-[inset_10px_0_18px_-14px_rgba(14,165,233,0.18),0_2px_8px_-4px_rgba(15,23,42,0.06)] hover:border-sky-300/80 hover:bg-white/95 hover:shadow-[inset_12px_0_20px_-14px_rgba(14,165,233,0.26),0_8px_18px_-10px_rgba(2,132,199,0.2)] dark:border-white/[0.07] dark:bg-[#171920] dark:shadow-[inset_10px_0_18px_-14px_rgba(56,189,248,0.2)] dark:hover:border-[#38BDF8]/40 dark:hover:bg-[#1C1F28] dark:hover:shadow-[inset_12px_0_20px_-14px_rgba(56,189,248,0.28)]",
    accentBar:
      "bg-gradient-to-b from-sky-400 to-blue-600 dark:from-[#38BDF8] dark:to-[#2563EB]",
    label: "text-sky-600 dark:text-[#7DD3FC]",
    linkText:
      "text-slate-900 group-hover:text-sky-700 dark:text-zinc-100 dark:group-hover:text-white",
    arrowBox:
      "bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white dark:bg-[#38BDF8]/12 dark:text-[#7DD3FC] dark:group-hover:bg-[#0284C7] dark:group-hover:text-white",
  },
  q3: {
    container:
      "border-slate-200/85 bg-white/78 backdrop-blur-md shadow-[inset_10px_0_18px_-14px_rgba(59,130,246,0.18),0_2px_8px_-4px_rgba(15,23,42,0.06)] hover:border-blue-300/80 hover:bg-white/95 hover:shadow-[inset_12px_0_20px_-14px_rgba(59,130,246,0.26),0_8px_18px_-10px_rgba(37,99,235,0.2)] dark:border-white/[0.07] dark:bg-[#171920] dark:shadow-[inset_10px_0_18px_-14px_rgba(96,165,250,0.2)] dark:hover:border-[#60A5FA]/40 dark:hover:bg-[#1C1F28] dark:hover:shadow-[inset_12px_0_20px_-14px_rgba(96,165,250,0.28)]",
    accentBar:
      "bg-gradient-to-b from-blue-400 to-blue-600 dark:from-[#60A5FA] dark:to-[#3B82F6]",
    label: "text-blue-600 dark:text-[#93C5FD]",
    linkText:
      "text-slate-900 group-hover:text-blue-700 dark:text-zinc-100 dark:group-hover:text-white",
    arrowBox:
      "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white dark:bg-[#60A5FA]/12 dark:text-[#93C5FD] dark:group-hover:bg-[#2563EB] dark:group-hover:text-white",
  },
  fn: {
    container:
      "border-slate-200/85 bg-white/78 backdrop-blur-md shadow-[inset_10px_0_18px_-14px_rgba(139,92,246,0.18),0_2px_8px_-4px_rgba(15,23,42,0.06)] hover:border-violet-300/80 hover:bg-white/95 hover:shadow-[inset_12px_0_20px_-14px_rgba(139,92,246,0.26),0_8px_18px_-10px_rgba(124,58,237,0.2)] dark:border-white/[0.07] dark:bg-[#171920] dark:shadow-[inset_10px_0_18px_-14px_rgba(167,139,250,0.2)] dark:hover:border-[#A78BFA]/40 dark:hover:bg-[#1C1F28] dark:hover:shadow-[inset_12px_0_20px_-14px_rgba(167,139,250,0.28)]",
    accentBar:
      "bg-gradient-to-b from-violet-400 to-violet-700 dark:from-[#A78BFA] dark:to-[#6D28D9]",
    label: "text-violet-600 dark:text-[#C4B5FD]",
    linkText:
      "text-slate-900 group-hover:text-violet-700 dark:text-zinc-100 dark:group-hover:text-white",
    arrowBox:
      "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white dark:bg-[#A78BFA]/12 dark:text-[#C4B5FD] dark:group-hover:bg-[#7C3AED] dark:group-hover:text-white",
  },
  an: {
    container:
      "border-slate-200/85 bg-white/78 backdrop-blur-md shadow-[inset_10px_0_18px_-14px_rgba(249,115,22,0.18),0_2px_8px_-4px_rgba(15,23,42,0.06)] hover:border-orange-300/80 hover:bg-white/95 hover:shadow-[inset_12px_0_20px_-14px_rgba(249,115,22,0.26),0_8px_18px_-10px_rgba(234,88,12,0.18)] dark:border-white/[0.07] dark:bg-[#171920] dark:shadow-[inset_10px_0_18px_-14px_rgba(251,146,60,0.2)] dark:hover:border-[#FB923C]/40 dark:hover:bg-[#1C1F28] dark:hover:shadow-[inset_12px_0_20px_-14px_rgba(251,146,60,0.28)]",
    accentBar:
      "bg-gradient-to-b from-orange-400 to-orange-600 dark:from-[#FB923C] dark:to-[#C2410C]",
    label: "text-orange-600 dark:text-[#FDBA74]",
    linkText:
      "text-slate-900 group-hover:text-orange-700 dark:text-zinc-100 dark:group-hover:text-white",
    arrowBox:
      "bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white dark:bg-[#FB923C]/12 dark:text-[#FDBA74] dark:group-hover:bg-[#EA580C] dark:group-hover:text-white",
  },
};

export function PaperSlotCell({
  recordId,
  slot,
  paper,
  isBookmarked,
  isSolved,
  onToggleBookmark,
  onToggleSolved,
}: PaperSlotCellProps) {
  const [copied, setCopied] = useState(false);
  const paperKey = makePaperKey(recordId, slot);
  const slotMeta = EXAM_SLOT_LABELS[slot];
  const slotTitle = getSlotShortTitle(slot);
  const SlotIcon = getSlotIcon(slot);
  const themeStyle = SLOT_STYLES[slot];

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!paper.url) return;
    try {
      await navigator.clipboard.writeText(paper.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  if (paper.status === "to_be_added") {
    return (
      <div
        title="Content is currently being updated for future release"
        className="flex min-h-[76px] min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-dashed border-indigo-300/65 bg-white/45 px-3.5 py-2.5 text-slate-600 backdrop-blur-sm dark:border-white/[0.12] dark:bg-[#14151B] dark:text-zinc-400"
      >
        <div className="flex min-w-0 items-center justify-between gap-2">
          <span className="truncate text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-400">
            {slotTitle}
          </span>
          <Clock className="h-3.5 w-3.5 shrink-0 text-indigo-400/80 dark:text-indigo-300/80" />
        </div>
        <div className="mt-1.5 text-xs font-medium text-slate-500 dark:text-zinc-300/90">
          To be added
        </div>
      </div>
    );
  }

  if (paper.status === "no_exam") {
    return (
      <div className="flex min-h-[76px] min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-white/70 bg-slate-100/45 px-3.5 py-2.5 text-slate-400 backdrop-blur-sm dark:border-white/[0.06] dark:bg-[#121318] dark:text-zinc-500">
        <div className="flex min-w-0 items-center justify-between gap-2">
          <span className="truncate text-[11px] font-semibold uppercase tracking-wider text-slate-400/80 dark:text-zinc-500">
            {slotTitle}
          </span>
          <Minus className="h-3.5 w-3.5 shrink-0 opacity-45" />
        </div>
        <div className="mt-1.5 text-xs font-medium text-slate-400 dark:text-zinc-500">
          {paper.label}
        </div>
      </div>
    );
  }

  if (paper.status === "not_applicable") {
    return (
      <div className="flex min-h-[76px] min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-white/55 bg-white/32 px-3.5 py-2.5 text-slate-400 backdrop-blur-sm dark:border-white/[0.05] dark:bg-[#101116] dark:text-zinc-600">
        <span className="truncate text-[11px] font-semibold uppercase tracking-wider opacity-65">
          {slotTitle}
        </span>
        <span className="mt-1.5 text-xs opacity-80">{paper.label}</span>
      </div>
    );
  }

  return (
    <div
      className={`@container group relative flex min-h-[76px] min-w-0 flex-col justify-between overflow-hidden rounded-xl border py-2.5 pl-4 pr-3.5 transition-all duration-200 hover:-translate-y-0.5 ${
        isSolved
          ? "border-emerald-200/90 bg-white/82 backdrop-blur-md shadow-[inset_10px_0_18px_-14px_rgba(16,185,129,0.22),0_2px_8px_-4px_rgba(16,185,129,0.1)] hover:border-emerald-300/90 hover:bg-white/95 dark:border-emerald-400/25 dark:bg-[#171920] dark:shadow-[inset_10px_0_18px_-14px_rgba(16,185,129,0.22)] dark:hover:border-emerald-400/45 dark:hover:bg-[#1C1F28]"
          : themeStyle.container
      }`}
    >
      {/* Subtle matte left gradient accent strip */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-[3.5px] ${
          isSolved
            ? "bg-gradient-to-b from-emerald-400 to-emerald-600 dark:from-[#34D399] dark:to-[#059669]"
            : themeStyle.accentBar
        }`}
      />

      {/* Full-tile stretched link so clicking anywhere opens the PDF */}
      <a
        href={paper.url}
        target="_blank"
        rel="noopener noreferrer"
        title={`Open ${paper.label} in Google Drive`}
        aria-label={`Open ${slotMeta.full} PDF (${paper.label})`}
        className="absolute inset-0 z-0 focus:outline-none"
      />

      {/* Top row: Exam title (always clean & never overlapped) */}
      <div className="pointer-events-none relative z-10 flex min-w-0 items-center justify-between gap-2">
        <span
          className={`flex min-w-0 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider ${
            isSolved ? "text-emerald-700 dark:text-emerald-300" : themeStyle.label
          }`}
        >
          <SlotIcon className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{slotTitle}</span>
        </span>

        {(isSolved || isBookmarked) && (
          <span className="flex shrink-0 items-center gap-1">
            {isSolved && (
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            )}
            {isBookmarked && (
              <Bookmark className="h-3.5 w-3.5 fill-current text-indigo-600 dark:text-indigo-400" />
            )}
          </span>
        )}
      </div>

      {/* Bottom row: Open PDF + bare hover-revealed 3 icons (no box, no overlap) + arrow */}
      <div className="relative z-10 mt-2 flex items-center justify-between gap-2">
        {/* Left label: stays visible on wide tiles, smoothly yields to the 3 icons on narrow tiles */}
        <span
          className={`pointer-events-none truncate text-[13px] font-semibold transition-all duration-150 group-hover:opacity-0 @[195px]:group-hover:opacity-100 group-focus-within:opacity-0 @[195px]:group-focus-within:opacity-100 ${
            isSolved
              ? "text-emerald-900 dark:text-emerald-200"
              : themeStyle.linkText
          }`}
        >
          {copied ? "Copied" : isSolved ? "Practiced" : "Open PDF"}
        </span>

        <div className="flex shrink-0 items-center gap-1.5">
          {/* 3 bare icons — no outer box/block, revealed cleanly on hover */}
          <div
            className="pointer-events-none absolute left-0 flex items-center gap-1 opacity-0 transition-opacity duration-150 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 @[195px]:static @[195px]:[@media(hover:none)]:pointer-events-auto @[195px]:[@media(hover:none)]:opacity-100"
          >
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleSolved(paperKey);
              }}
              title={isSolved ? "Marked as practiced" : "Mark as practiced"}
              aria-label={
                isSolved
                  ? `Unmark ${slotMeta.full} as practiced`
                  : `Mark ${slotMeta.full} as practiced`
              }
              className={`flex h-6 w-6 items-center justify-center rounded-md transition-colors ${
                isSolved
                  ? "text-emerald-600 hover:bg-emerald-500/15 dark:text-emerald-400"
                  : "text-slate-500 hover:bg-black/[0.06] hover:text-emerald-600 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-emerald-300"
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleBookmark(paperKey);
              }}
              title={isBookmarked ? "Remove bookmark" : "Save paper"}
              aria-label={
                isBookmarked ? `Remove ${slotMeta.full} bookmark` : `Bookmark ${slotMeta.full}`
              }
              className={`flex h-6 w-6 items-center justify-center rounded-md transition-colors ${
                isBookmarked
                  ? "text-indigo-600 hover:bg-indigo-500/15 dark:text-indigo-400"
                  : "text-slate-500 hover:bg-black/[0.06] hover:text-indigo-600 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-indigo-300"
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
            </button>

            <button
              type="button"
              onClick={handleCopy}
              title={copied ? "Link copied!" : `Copy Drive link (${paper.label})`}
              aria-label={`Copy Google Drive link for ${slotMeta.full}`}
              className={`flex h-6 w-6 items-center justify-center rounded-md transition-colors ${
                copied
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-slate-500 hover:bg-black/[0.06] hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-slate-100"
              }`}
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </button>
          </div>

          {/* Open PDF arrow indicator */}
          <span
            className={`pointer-events-none flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition-all duration-200 ${
              isSolved
                ? "bg-emerald-200/70 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white dark:bg-emerald-400/20 dark:text-emerald-300 dark:group-hover:bg-emerald-500 dark:group-hover:text-white"
                : themeStyle.arrowBox
            }`}
          >
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
