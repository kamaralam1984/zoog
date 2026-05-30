"use client";
import { useState, useEffect } from "react";
import AdminTable from "@/components/admin/AdminTable";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function DirectoryAdmin() {
  const [stats, setStats] = useState<any>(null);
  const [results, setResults] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");

  useEffect(() => {
    fetch(`${API}/directory/stats`).then(r => r.json()).then(setStats).catch(() => {});
  }, []);

  const doSearch = () => {
    if (!search) return;
    setLoading(true);
    fetch(`${API}/directory/search?q=${encodeURIComponent(search)}&type=${type}&limit=20`)
      .then(r => r.json())
      .then(res => { setResults(res.data ?? res.results ?? []); setTotal(res.total ?? 0); })
      .catch(() => setResults([]))
      .finally(() => setLoading(false));
  };

  const statItems = stats ? Object.entries(stats).filter(([k]) => k !== "total") : [];

  const cols = [
    { key: "type", label: "Type", render: (r: any) => (
      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[#e8f0fe] text-[#1a73e8]">{r.type ?? "—"}</span>
    )},
    { key: "name", label: "Name" },
    { key: "description", label: "Description", render: (r: any) => (
      <span className="truncate block max-w-[200px]">{r.description ?? "—"}</span>
    )},
    { key: "location", label: "Location" },
    { key: "score", label: "Score" },
  ];

  return (
    <div className="p-6 max-w-6xl">
      <div className="mb-5">
        <h1 className="text-lg font-bold text-[#202124]">Directory Management</h1>
        <p className="text-xs text-[#9aa0a6]">Full-text indexed directory across all entity types</p>
      </div>

      {/* Stats cards */}
      {statItems.length > 0 && (
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-5">
          {statItems.map(([key, count]) => (
            <div key={key} className="bg-white rounded-xl border border-[#e8eaed] p-3 text-center">
              <p className="text-xl font-bold text-[#1a73e8]">{String(count)}</p>
              <p className="text-[10px] text-[#9aa0a6] capitalize">{key}</p>
            </div>
          ))}
          {stats?.total && (
            <div className="bg-[#e8f0fe] rounded-xl border border-[#1a73e8]/20 p-3 text-center">
              <p className="text-xl font-bold text-[#1a73e8]">{stats.total}</p>
              <p className="text-[10px] text-[#1a73e8] font-medium">Total</p>
            </div>
          )}
        </div>
      )}

      {/* Search */}
      <div className="flex gap-2 mb-4">
        <input
          className="border border-[#e8eaed] rounded-lg px-3 py-1.5 text-xs outline-none focus:border-[#1a73e8] flex-1"
          placeholder="Search directory..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          onKeyDown={e => e.key === "Enter" && doSearch()}
        />
        <select value={type} onChange={e => setType(e.target.value)}
          className="border border-[#e8eaed] rounded-lg px-2 py-1.5 text-xs outline-none bg-white">
          {["all","business","software","startup","creator","knowledge"].map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <button onClick={doSearch}
          className="px-3 py-1.5 bg-[#1a73e8] text-white text-xs rounded-lg font-medium hover:bg-[#1557b0]">Search</button>
      </div>

      {results.length > 0 && (
        <>
          <p className="text-xs text-[#9aa0a6] mb-2">{total} results</p>
          <AdminTable columns={cols} data={results} loading={loading} />
        </>
      )}
      {results.length === 0 && !loading && search && (
        <div className="bg-white rounded-xl border border-[#e8eaed] p-8 text-center text-sm text-[#9aa0a6]">
          No results for "{search}"
        </div>
      )}
    </div>
  );
}
