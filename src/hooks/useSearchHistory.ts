"use client";
import { useState, useEffect, useCallback } from "react";

const KEY = "zoogel_search_history";
const MAX = 200;

export interface SearchEntry {
  q: string;
  type: string;
  ts: number;
}

export function useSearchHistory() {
  const [history, setHistory] = useState<SearchEntry[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      setHistory(raw ? JSON.parse(raw) : []);
    } catch { setHistory([]); }
  }, []);

  const push = useCallback((q: string, type = "web") => {
    if (!q.trim()) return;
    const entry: SearchEntry = { q: q.trim(), type, ts: Date.now() };
    const raw = localStorage.getItem(KEY);
    const prev: SearchEntry[] = raw ? JSON.parse(raw) : [];
    // Deduplicate same query — move to top
    const deduped = prev.filter(e => !(e.q === entry.q && e.type === entry.type));
    const next = [entry, ...deduped].slice(0, MAX);
    localStorage.setItem(KEY, JSON.stringify(next));
    setHistory(next);
  }, []);

  const remove = useCallback((ts: number) => {
    setHistory(prev => {
      const next = prev.filter(e => e.ts !== ts);
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    localStorage.removeItem(KEY);
    setHistory([]);
  }, []);

  return { history, push, remove, clear };
}
