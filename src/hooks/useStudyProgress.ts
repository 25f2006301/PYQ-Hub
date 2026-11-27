import { useCallback, useEffect, useState } from "react";
import type { ExamSlotKey } from "../data/pyqData";

const BOOKMARKS_KEY = "pyq-hub-bookmarks-v1";
const SOLVED_KEY = "pyq-hub-solved-v1";

export function makePaperKey(recordId: string, slot: ExamSlotKey): string {
  return `${recordId}__${slot}`;
}

function loadSet(key: string): Set<string> {
  if (typeof window === "undefined") return new Set();
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === "string"));
    }
  } catch {
    // Ignore storage read errors
  }
  return new Set();
}

function saveSet(key: string, values: Set<string>) {
  try {
    window.localStorage.setItem(key, JSON.stringify(Array.from(values)));
  } catch {
    // Ignore storage write errors
  }
}

export function useStudyProgress() {
  const [bookmarks, setBookmarks] = useState<Set<string>>(() => loadSet(BOOKMARKS_KEY));
  const [solved, setSolved] = useState<Set<string>>(() => loadSet(SOLVED_KEY));

  useEffect(() => {
    saveSet(BOOKMARKS_KEY, bookmarks);
  }, [bookmarks]);

  useEffect(() => {
    saveSet(SOLVED_KEY, solved);
  }, [solved]);

  const toggleBookmark = useCallback((paperKey: string) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(paperKey)) {
        next.delete(paperKey);
      } else {
        next.add(paperKey);
      }
      return next;
    });
  }, []);

  const toggleSolved = useCallback((paperKey: string) => {
    setSolved((prev) => {
      const next = new Set(prev);
      if (next.has(paperKey)) {
        next.delete(paperKey);
      } else {
        next.add(paperKey);
      }
      return next;
    });
  }, []);

  const clearBookmarks = useCallback(() => {
    setBookmarks(new Set());
  }, []);

  const clearSolved = useCallback(() => {
    setSolved(new Set());
  }, []);

  return {
    bookmarks,
    solved,
    toggleBookmark,
    toggleSolved,
    clearBookmarks,
    clearSolved,
  };
}
