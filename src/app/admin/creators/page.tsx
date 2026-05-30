"use client";
import { useState, useEffect } from "react";
import AdminTable from "@/components/admin/AdminTable";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function CreatorsAdmin() {
  const [data, setData] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const load = (p: number, q: string) => {
    setLoading(true);
    // Creators are pulled via GitHub users search or discovery service
    const url = q
      ? `${API}/search?type=creator&q=${encodeURIComponent(q)}&page=${p}&limit=15`
      : `${API}/discovery/creators?page=${p}&limit=15`;
    fetch(url).then(r => r.json()).then(res => {
      setData(res.data ?? res.results ?? []);
      setTotal(res.total ?? 0);
    }).catch(() => setData([])).finally(() => setLoading(false));
  };

  useEffect(() => { load(page, search); }, [page]);

  const cols = [
    { key: "avatar_url", label: "Avatar", render: (r: any) => r.avatar_url
      ? <img src={r.avatar_url} alt="" className="w-7 h-7 rounded-full" />
      : <div className="w-7 h-7 rounded-full bg-[#e8f0fe] flex items-center justify-center text-xs text-[#1a73e8]">?</div> },
    { key: "login", label: "Handle", render: (r: any) => r.login ?? r.name ?? r.username ?? "—" },
    { key: "name", label: "Name" },
    { key: "type", label: "Type", render: (r: any) => (
      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[#e6f4ea] text-[#34a853]">{r.type ?? "Creator"}</span>
    )},
    { key: "followers", label: "Followers", render: (r: any) => r.followers?.toLocaleString() ?? "—" },
    { key: "public_repos", label: "Repos" },
    { key: "html_url", label: "Profile", render: (r: any) => r.html_url
      ? <a href={r.html_url} target="_blank" rel="noreferrer" className="text-[#1a73e8] hover:underline text-[10px]">View →</a> : "—" },
  ];

  const pages = Math.ceil(total / 15);

  return (
    <div className="p-6 max-w-6xl">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-lg font-bold text-[#202124]">Creator Management</h1>
          <p className="text-xs text-[#9aa0a6]">GitHub & developer creators via GitHub API</p>
        </div>
        <div className="flex gap-2">
          <input
            className="border border-[#e8eaed] rounded-lg px-3 py-1.5 text-xs outline-none focus:border-[#1a73e8] w-52"
            placeholder="Search creators..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === "Enter" && (setPage(1), load(1, search))}
          />
          <button onClick={() => { setPage(1); load(1, search); }}
            className="px-3 py-1.5 bg-[#1a73e8] text-white text-xs rounded-lg font-medium hover:bg-[#1557b0]">Search</button>
        </div>
      </div>
      <AdminTable columns={cols} data={data} loading={loading} emptyText="Enter a search to discover creators via GitHub API" />
      {pages > 1 && (
        <div className="flex items-center justify-between mt-3">
          <p className="text-xs text-[#9aa0a6]">Page {page} of {pages}</p>
          <div className="flex gap-1">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
              className="px-3 py-1 text-xs border border-[#e8eaed] rounded-lg disabled:opacity-40 hover:bg-[#f8f9fa]">Prev</button>
            <button disabled={page === pages} onClick={() => setPage(p => p + 1)}
              className="px-3 py-1 text-xs border border-[#e8eaed] rounded-lg disabled:opacity-40 hover:bg-[#f8f9fa]">Next</button>
          </div>
        </div>
      )}
    </div>
  );
}
