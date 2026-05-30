"use client";
import { useState, useEffect } from "react";
import AdminTable from "@/components/admin/AdminTable";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function SoftwareAdmin() {
  const [data, setData] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const load = (p: number, q: string) => {
    setLoading(true);
    const url = q
      ? `${API}/software/search?q=${encodeURIComponent(q)}&page=${p}`
      : `${API}/software?page=${p}&limit=15`;
    fetch(url).then(r => r.json()).then(res => {
      setData(res.data ?? res.results ?? []);
      setTotal(res.total ?? 0);
    }).catch(() => setData([])).finally(() => setLoading(false));
  };

  useEffect(() => { load(page, search); }, [page]);

  const cols = [
    { key: "name", label: "Name" },
    { key: "category", label: "Category" },
    { key: "type", label: "Type" },
    { key: "pricing", label: "Pricing", render: (r: any) => (
      <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-medium ${r.pricing === "Free" ? "bg-[#e6f4ea] text-[#34a853]" : "bg-[#fce8e6] text-[#ea4335]"}`}>
        {r.pricing ?? "—"}
      </span>
    )},
    { key: "stars", label: "Stars", render: (r: any) => r.stars ? `⭐ ${r.stars}` : "—" },
    { key: "website", label: "Website", render: (r: any) => r.website
      ? <a href={r.website} target="_blank" rel="noreferrer" className="text-[#1a73e8] hover:underline block truncate max-w-[120px]">{r.website}</a> : "—" },
  ];

  const pages = Math.ceil(total / 15);

  return (
    <div className="p-6 max-w-6xl">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-lg font-bold text-[#202124]">Software Management</h1>
          <p className="text-xs text-[#9aa0a6]">{total} software listings</p>
        </div>
        <div className="flex gap-2">
          <input
            className="border border-[#e8eaed] rounded-lg px-3 py-1.5 text-xs outline-none focus:border-[#1a73e8] w-52"
            placeholder="Search software..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            onKeyDown={e => e.key === "Enter" && (setPage(1), load(1, search))}
          />
          <button onClick={() => { setPage(1); load(1, search); }}
            className="px-3 py-1.5 bg-[#1a73e8] text-white text-xs rounded-lg font-medium hover:bg-[#1557b0]">Search</button>
        </div>
      </div>
      <AdminTable columns={cols} data={data} loading={loading} />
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
