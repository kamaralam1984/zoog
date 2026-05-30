"use client";
import { useState, useEffect } from "react";
import api from "@/lib/api";

export function useSearch(query: string, type = "web", page = 1) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    api.search.query(query, type, page)
      .then(setData)
      .catch(() => setError("Search failed. Please try again."))
      .finally(() => setLoading(false));
  }, [query, type, page]);

  return { data, loading, error };
}

export function useKnowledgePanel(query: string) {
  const [panel, setPanel] = useState<any>(null);

  useEffect(() => {
    if (!query.trim()) return;
    api.knowledge.panel(query).then(setPanel).catch(() => {});
  }, [query]);

  return panel;
}
