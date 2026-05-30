"use client";
import { useState, useEffect } from "react";
import api from "@/lib/api";

export function useTrends(period = "today") {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.trends.get(period)
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [period]);

  return { data, loading };
}
