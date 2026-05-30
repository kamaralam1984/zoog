"use client";
import { useState, useEffect } from "react";

type LogLevel = "info" | "warn" | "error" | "debug";

interface LogEntry {
  ts: string;
  level: LogLevel;
  service: string;
  message: string;
}

const LEVEL_COLORS: Record<LogLevel, string> = {
  info: "#1a73e8",
  warn: "#fbbc04",
  error: "#ea4335",
  debug: "#9aa0a6",
};

const SEED_LOGS: LogEntry[] = [
  { ts: "2026-05-30T10:00:01Z", level: "info", service: "bootstrap", message: "NestJS application started on port 4000" },
  { ts: "2026-05-30T10:00:02Z", level: "info", service: "database", message: "PostgreSQL connection established" },
  { ts: "2026-05-30T10:00:03Z", level: "info", service: "redis", message: "Redis connection established on port 6379" },
  { ts: "2026-05-30T10:00:04Z", level: "info", service: "opensearch", message: "OpenSearch cluster healthy — 1 node active" },
  { ts: "2026-05-30T10:00:05Z", level: "info", service: "rss", message: "RSS aggregation initialized — 17 feeds across 8 categories" },
  { ts: "2026-05-30T10:01:00Z", level: "info", service: "crawler", message: "CrawlerService ready — BullMQ queue connected" },
  { ts: "2026-05-30T10:01:30Z", level: "info", service: "auth", message: "JWT strategy registered — access token expiry: 15m" },
  { ts: "2026-05-30T10:02:00Z", level: "warn", service: "trends", message: "GDELT trends source unavailable — using fallback data" },
  { ts: "2026-05-30T10:02:30Z", level: "info", service: "search", message: "Universal search engine initialized with 9 types" },
  { ts: "2026-05-30T10:03:00Z", level: "info", service: "business", message: "Business index loaded — 2,400+ entries" },
  { ts: "2026-05-30T10:03:30Z", level: "info", service: "startups", message: "Startup index loaded — 890+ entries" },
  { ts: "2026-05-30T10:04:00Z", level: "info", service: "jobs", message: "Jobs index loaded — 560+ entries" },
  { ts: "2026-05-30T10:04:30Z", level: "debug", service: "github", message: "GitHub API rate limit: 4987/5000 remaining" },
  { ts: "2026-05-30T10:05:00Z", level: "info", service: "weather", message: "Weather service connected — Open-Meteo API" },
  { ts: "2026-05-30T10:05:30Z", level: "warn", service: "qdrant", message: "Qdrant vector DB not reachable — AI features degraded" },
];

export default function LogsAdmin() {
  const [logs, setLogs] = useState<LogEntry[]>(SEED_LOGS);
  const [filter, setFilter] = useState<LogLevel | "all">("all");
  const [search, setSearch] = useState("");
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!live) return;
    const interval = setInterval(() => {
      const services = ["search", "auth", "business", "crawler", "rss", "github"];
      const messages = [
        "Request GET /search?q=AI completed — 12ms",
        "JWT token verified for user session",
        "Crawler queued 3 new URLs",
        "RSS feed refreshed — 5 new articles",
        "GitHub API call successful",
        "Business listing fetched — id: biz_" + Math.floor(Math.random() * 9999),
      ];
      const levels: LogLevel[] = ["info", "info", "info", "debug", "warn"];
      const newLog: LogEntry = {
        ts: new Date().toISOString(),
        level: levels[Math.floor(Math.random() * levels.length)],
        service: services[Math.floor(Math.random() * services.length)],
        message: messages[Math.floor(Math.random() * messages.length)],
      };
      setLogs(prev => [newLog, ...prev].slice(0, 200));
    }, 2000);
    return () => clearInterval(interval);
  }, [live]);

  const filtered = logs.filter(l =>
    (filter === "all" || l.level === filter) &&
    (!search || l.message.toLowerCase().includes(search.toLowerCase()) || l.service.includes(search.toLowerCase()))
  );

  const counts = { info: 0, warn: 0, error: 0, debug: 0 };
  logs.forEach(l => counts[l.level]++);

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-lg font-bold text-[#202124]">Logs Viewer</h1>
          <p className="text-xs text-[#9aa0a6]">{logs.length} entries — last 200 shown</p>
        </div>
        <button onClick={() => setLive(l => !l)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${live ? "bg-[#e6f4ea] text-[#34a853] border border-[#34a853]/30" : "bg-[#f8f9fa] text-[#5f6368] border border-[#e8eaed]"}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${live ? "bg-[#34a853] animate-pulse" : "bg-[#9aa0a6]"}`} />
          {live ? "Live" : "Paused"}
        </button>
      </div>

      {/* Level counts */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {(["all", "info", "warn", "error", "debug"] as const).map(l => (
          <button key={l} onClick={() => setFilter(l)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${filter === l ? "text-white" : "bg-[#f8f9fa] text-[#5f6368] hover:bg-[#e8eaed]"}`}
            style={filter === l ? { background: l === "all" ? "#202124" : LEVEL_COLORS[l as LogLevel] } : {}}>
            {l === "all" ? `All (${logs.length})` : `${l} (${counts[l as LogLevel]})`}
          </button>
        ))}
        <input
          className="ml-auto border border-[#e8eaed] rounded-lg px-3 py-1 text-xs outline-none focus:border-[#1a73e8] w-48"
          placeholder="Filter logs..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Log list */}
      <div className="bg-[#202124] rounded-xl overflow-hidden font-mono">
        <div className="max-h-[500px] overflow-y-auto">
          {filtered.map((l, i) => (
            <div key={i} className="flex items-start gap-3 px-4 py-1.5 border-b border-white/5 hover:bg-white/5 text-[11px]">
              <span className="text-[#9aa0a6] shrink-0 w-20">{new Date(l.ts).toLocaleTimeString()}</span>
              <span className="shrink-0 w-10 font-bold uppercase" style={{ color: LEVEL_COLORS[l.level] }}>{l.level}</span>
              <span className="text-[#9b59b6] shrink-0 w-16">[{l.service}]</span>
              <span className="text-[#e8eaed]">{l.message}</span>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="px-4 py-8 text-center text-[#9aa0a6] text-xs">No logs match the current filter</div>
          )}
        </div>
      </div>
    </div>
  );
}
