"use client";
import { useState, useEffect, useCallback } from "react";

const KEY = "zoogel_bookmarks";

export interface Bookmark {
  id: string;
  type: "search" | "business" | "article" | "software" | "startup" | "job" | "page";
  title: string;
  url: string;
  description?: string;
  savedAt: number;
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      setBookmarks(raw ? JSON.parse(raw) : []);
    } catch { setBookmarks([]); }
  }, []);

  const save = useCallback((list: Bookmark[]) => {
    localStorage.setItem(KEY, JSON.stringify(list));
    setBookmarks(list);
  }, []);

  const add = useCallback((item: Omit<Bookmark, "id" | "savedAt">) => {
    setBookmarks(prev => {
      const exists = prev.find(b => b.url === item.url);
      if (exists) return prev;
      const next = [{ ...item, id: crypto.randomUUID(), savedAt: Date.now() }, ...prev];
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setBookmarks(prev => {
      const next = prev.filter(b => b.id !== id);
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const isBookmarked = useCallback((url: string) => {
    return bookmarks.some(b => b.url === url);
  }, [bookmarks]);

  const clear = useCallback(() => {
    localStorage.removeItem(KEY);
    setBookmarks([]);
  }, []);

  return { bookmarks, add, remove, isBookmarked, clear };
}
