"use client";
import { useState } from "react";

const API_BASE = "http://localhost:4000";

const ENDPOINTS = [
  { tag: "Search", method: "GET", path: "/search", desc: "Universal search — ?q=&type=web|news|images|research|code|jobs|business|startups|software&page&limit" },
  { tag: "Search", method: "GET", path: "/search/suggest", desc: "Autocomplete suggestions — ?q=" },
  { tag: "Search", method: "GET", path: "/search/universal", desc: "Cross-source universal search — ?q=" },
  { tag: "Business", method: "GET", path: "/business", desc: "List businesses — ?page&limit&industry&search" },
  { tag: "Business", method: "GET", path: "/business/analytics", desc: "Industry breakdown + total count" },
  { tag: "Business", method: "GET", path: "/business/rankings", desc: "Top businesses by rating — ?limit" },
  { tag: "Business", method: "GET", path: "/business/search", desc: "Search businesses — ?q&page&limit" },
  { tag: "Business", method: "GET", path: "/business/:id", desc: "Get business by ID" },
  { tag: "Business", method: "POST", path: "/business", desc: "Create business listing (JWT required)" },
  { tag: "Software", method: "GET", path: "/software", desc: "List software — ?page&limit&category&type" },
  { tag: "Software", method: "GET", path: "/software/search", desc: "Search software — ?q&page" },
  { tag: "Software", method: "GET", path: "/software/:id", desc: "Get software by ID" },
  { tag: "Startups", method: "GET", path: "/startups", desc: "List startups — ?page&limit" },
  { tag: "Startups", method: "GET", path: "/startups/search", desc: "Search startups — ?q&page&limit" },
  { tag: "Jobs", method: "GET", path: "/jobs", desc: "List jobs — ?page&limit&type&domain&location" },
  { tag: "Jobs", method: "GET", path: "/jobs/stats", desc: "Job market stats" },
  { tag: "Jobs", method: "GET", path: "/jobs/search", desc: "Search jobs — ?q&page&limit" },
  { tag: "Directory", method: "GET", path: "/directory/search", desc: "Full directory search — ?q&type=all|business|software|startup|creator&page&limit" },
  { tag: "Directory", method: "GET", path: "/directory/stats", desc: "Total entries per category" },
  { tag: "Auth", method: "POST", path: "/auth/register", desc: "Register new user — { email, password, name }" },
  { tag: "Auth", method: "POST", path: "/auth/login", desc: "Login — returns access + refresh tokens" },
  { tag: "Auth", method: "POST", path: "/auth/refresh", desc: "Refresh access token" },
  { tag: "News", method: "GET", path: "/news", desc: "Aggregated news — ?category&page&limit" },
  { tag: "Trends", method: "GET", path: "/trends", desc: "Trending topics" },
  { tag: "Weather", method: "GET", path: "/weather", desc: "Current weather — ?city=" },
  { tag: "Maps", method: "GET", path: "/maps/search", desc: "Local search via Nominatim — ?q=" },
  { tag: "Knowledge", method: "GET", path: "/knowledge/search", desc: "Knowledge base search — ?q=" },
  { tag: "Graph", method: "GET", path: "/graph/nodes", desc: "Knowledge graph nodes" },
  { tag: "Graph", method: "GET", path: "/graph/edges", desc: "Knowledge graph edges" },
  { tag: "AI", method: "POST", path: "/ai/chat", desc: "AI chat search" },
  { tag: "Crawler", method: "POST", path: "/crawler/queue", desc: "Queue URL for crawling (JWT required)" },
];

const METHOD_COLOR: Record<string, string> = { GET: "#34a853", POST: "#1a73e8", PUT: "#fbbc04", DELETE: "#ea4335" };
const TAGS = ["All", ...Array.from(new Set(ENDPOINTS.map(e => e.tag)))];

export default function ApiManagementAdmin() {
  const [activeTag, setActiveTag] = useState("All");
  const [search, setSearch] = useState("");
  const [testing, setTesting] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  const filtered = ENDPOINTS.filter(e =>
    (activeTag === "All" || e.tag === activeTag) &&
    (!search || e.path.includes(search) || e.desc.toLowerCase().includes(search.toLowerCase()))
  );

  const testEndpoint = async (path: string) => {
    setTesting(path);
    setResult(null);
    try {
      const res = await fetch(`${API_BASE}${path}`);
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2).slice(0, 1000));
    } catch {
      setResult("Error: backend not reachable. Start NestJS on port 4000.");
    } finally { setTesting(null); }
  };

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-lg font-bold text-[#202124]">API Management</h1>
          <p className="text-xs text-[#9aa0a6]">{ENDPOINTS.length} endpoints · NestJS backend on {API_BASE}</p>
        </div>
        <a href={`${API_BASE}/api`} target="_blank" rel="noreferrer"
          className="px-3 py-1.5 bg-[#1a73e8] text-white text-xs rounded-lg font-medium hover:bg-[#1557b0]">
          Swagger UI →
        </a>
      </div>

      {/* Tag filters */}
      <div className="flex gap-1 flex-wrap mb-4">
        {TAGS.map(t => (
          <button key={t} onClick={() => setActiveTag(t)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${activeTag === t ? "bg-[#202124] text-white" : "bg-[#f8f9fa] text-[#5f6368] hover:bg-[#e8eaed]"}`}>
            {t}
          </button>
        ))}
        <input
          className="ml-auto border border-[#e8eaed] rounded-lg px-3 py-1 text-xs outline-none focus:border-[#1a73e8] w-44"
          placeholder="Filter endpoints..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Endpoint list */}
      <div className="bg-white rounded-xl border border-[#e8eaed] divide-y divide-[#f1f3f4]">
        {filtered.map(e => (
          <div key={e.method + e.path} className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#f8f9fa] group">
            <span className="text-[10px] font-bold w-9 shrink-0" style={{ color: METHOD_COLOR[e.method] }}>{e.method}</span>
            <code className="text-xs text-[#202124] font-mono w-52 shrink-0 truncate">{e.path}</code>
            <span className="text-[11px] text-[#9aa0a6] flex-1">{e.desc}</span>
            {e.method === "GET" && (
              <button
                onClick={() => testEndpoint(e.path)}
                disabled={testing === e.path}
                className="opacity-0 group-hover:opacity-100 px-2 py-0.5 text-[10px] border border-[#e8eaed] rounded text-[#5f6368] hover:border-[#1a73e8] hover:text-[#1a73e8] transition-all">
                {testing === e.path ? "..." : "Test"}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Test result */}
      {result && (
        <div className="mt-4 bg-[#202124] rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs text-[#9aa0a6] font-mono">Response</p>
            <button onClick={() => setResult(null)} className="text-[#9aa0a6] text-xs hover:text-white">✕ Close</button>
          </div>
          <pre className="text-[11px] text-[#e8eaed] overflow-x-auto">{result}</pre>
        </div>
      )}
    </div>
  );
}
