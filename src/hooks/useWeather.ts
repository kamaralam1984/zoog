"use client";
import { useState, useEffect } from "react";
import api from "@/lib/api";

export function useWeather(city = "New Delhi") {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.weather.byCity(city)
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [city]);

  return { data, loading };
}
