import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";

export interface GlassSelectOption {
  value: string;
  label: string;
  code?: string;
  codeTone?: "indigo" | "teal";
  hint?: string;
  group?: string;
}

interface GlassSelectProps {
  id?: string;
  label: string;
  value: string;
  options: GlassSelectOption[];
  onChange: (value: string) => void;
  maxMenuHeightClass?: string;
  align?: "left" | "right";
}

export function GlassSelect({
  id,
  label,
  value,
  options,
  onChange,
  maxMenuHeightClass = "max-h-72",
  align = "left",
}: GlassSelectProps) {
  const generatedId = useId();
  const buttonId = id ?? generatedId;
  const listboxId = `${buttonId}-listbox`;

  const [open, setOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const selectedOption = useMemo(
    () => options.find((opt) => opt.value === value) ?? options[0],
    [options, value]
  );

  // Sync highlighted option to current selection when menu opens
  useEffect(() => {
    if (open) {
      const currentIndex = options.findIndex((opt) => opt.value === value);
      setHighlightedIdx(currentIndex >= 0 ? currentIndex : 0);
    }
  }, [open, options, value]);

  // Close on outside pointer down
  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [open]);

  // Keep keyboard-highlighted item scrolled into view
  useEffect(() => {
    if (!open || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(
      `[data-option-index="${highlightedIdx}"]`
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [open, highlightedIdx]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev - 1 + options.length) % options.length);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const target = options[highlightedIdx];
      if (target) {
        onChange(target.value);
        setOpen(false);
      }
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  // Pre-compute grouped rendering blocks while preserving flat indices
  const renderedBlocks = useMemo(() => {
    const blocks: { group?: string; items: { opt: GlassSelectOption; flatIdx: number }[] }[] = [];
    options.forEach((opt, flatIdx) => {
      const last = blocks[blocks.length - 1];
      if (last && last.group === opt.group) {
        last.items.push({ opt, flatIdx });
      } else {
        blocks.push({ group: opt.group, items: [{ opt, flatIdx }] });
      }
    });
    return blocks;
  }, [options]);

  return (
    <div ref={wrapperRef} className="relative flex flex-col gap-1.5">
      <label
        htmlFor={buttonId}
        className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400"
      >
        {label}
      </label>

      <button
        id={buttonId}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleKeyDown}
        className={`flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 text-left text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/15 ${
          open
            ? "border-indigo-400/80 bg-white/95 text-slate-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_14px_-6px_rgba(79,70,229,0.2)] dark:border-white/[0.24] dark:bg-[#171921] dark:text-white dark:shadow-none"
            : "border-white/80 bg-white/65 text-slate-800 shadow-[inset_0_1px_2px_rgba(15,23,42,0.03)] hover:border-indigo-200/90 hover:bg-white/85 dark:border-white/[0.09] dark:bg-[#0D0E13] dark:text-zinc-100 dark:shadow-none dark:hover:border-white/[0.18] dark:hover:bg-[#12141B]"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2 truncate">
          {selectedOption?.code && (
            <span
              className={`shrink-0 font-mono text-xs font-semibold ${
                selectedOption.codeTone === "teal"
                  ? "text-teal-600 dark:text-teal-300"
                  : "text-indigo-600 dark:text-indigo-300"
              }`}
            >
              {selectedOption.code}
            </span>
          )}
          <span className="truncate">{selectedOption?.label}</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 dark:text-zinc-400 ${
            open ? "rotate-180 text-indigo-500 dark:text-indigo-300" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={listboxId}
            ref={listRef}
            role="listbox"
            aria-label={label}
            initial={{ opacity: 0, y: 6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.99 }}
            transition={{ duration: 0.14, ease: "easeOut" }}
            className={`absolute top-[calc(100%+6px)] z-50 min-w-full w-max max-w-[min(360px,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-white/95 bg-white/92 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,1),0_24px_52px_-14px_rgba(15,23,42,0.22),0_4px_14px_-4px_rgba(79,70,229,0.12)] backdrop-blur-3xl backdrop-saturate-150 dark:border-white/[0.12] dark:bg-[#171921]/98 dark:shadow-[0_24px_56px_-12px_rgba(0,0,0,0.88)] ${
              align === "right" ? "left-0 sm:left-auto sm:right-0" : "left-0"
            } ${maxMenuHeightClass}`}
          >
            {renderedBlocks.map((block, bIdx) => (
              <div
                key={block.group ?? `block-${bIdx}`}
                className={bIdx > 0 ? "mt-1 border-t border-slate-900/[0.06] pt-1 dark:border-white/[0.08]" : ""}
              >
                {block.group && (
                  <div className="px-2.5 pb-1 pt-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                    {block.group}
                  </div>
                )}

                {block.items.map(({ opt, flatIdx }) => {
                  const isSelected = opt.value === value;
                  const isHighlighted = flatIdx === highlightedIdx;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      data-option-index={flatIdx}
                      aria-selected={isSelected}
                      onMouseEnter={() => setHighlightedIdx(flatIdx)}
                      onClick={() => {
                        onChange(opt.value);
                        setOpen(false);
                      }}
                      className={`group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left text-[13px] transition-all duration-150 ease-out active:scale-[0.99] ${
                        isSelected
                          ? "bg-indigo-50/95 font-semibold text-indigo-700 shadow-[inset_0_0_0_1px_rgba(99,102,241,0.22)] dark:bg-indigo-500/[0.18] dark:text-white dark:shadow-[inset_0_0_0_1px_rgba(129,140,248,0.3)]"
                          : isHighlighted
                          ? "bg-slate-900/[0.065] text-slate-950 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.06)] dark:bg-white/[0.09] dark:text-white dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]"
                          : "text-slate-700 hover:bg-slate-900/[0.065] hover:text-slate-950 dark:text-zinc-300 dark:hover:bg-white/[0.09] dark:hover:text-white"
                      }`}
                    >
                      <span
                        className={`flex min-w-0 items-center gap-2 transition-transform duration-150 ease-out ${
                          isHighlighted && !isSelected ? "translate-x-1" : "translate-x-0"
                        }`}
                      >
                        {opt.code && (
                          <span
                            className={`shrink-0 font-mono text-[11px] font-semibold transition-colors duration-150 ${
                              opt.codeTone === "teal"
                                ? "text-teal-600 dark:text-teal-300"
                                : "text-indigo-600 dark:text-indigo-300"
                            }`}
                          >
                            {opt.code}
                          </span>
                        )}
                        <span className="truncate">{opt.label}</span>
                      </span>

                      <span className="flex shrink-0 items-center gap-1.5">
                        {opt.hint && (
                          <span className="text-[11px] font-normal text-slate-400 dark:text-zinc-500">
                            {opt.hint}
                          </span>
                        )}
                        {isSelected && (
                          <Check className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-300" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
