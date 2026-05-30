"use client";
import { useState, useEffect } from "react";
import AdminTable from "@/components/admin/AdminTable";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function UsersAdmin() {
  const [data, setData] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setLoading(true);
    fetch(`${API}/auth/users?page=${page}&limit=20`)
      .then(r => r.json())
      .then(res => { setData(res.data ?? []); setTotal(res.total ?? 0); })
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, [page]);

  const cols = [
    { key: "id", label: "ID", render: (r: any) => <span className="font-mono text-[10px] text-[#9aa0a6]">{String(r.id).slice(0, 8)}…</span> },
    { key: "email", label: "Email" },
    { key: "name", label: "Name" },
    { key: "role", label: "Role", render: (r: any) => (
      <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-medium ${r.role === "admin" ? "bg-[#fce8e6] text-[#ea4335]" : "bg-[#f8f9fa] text-[#5f6368]"}`}>
        {r.role ?? "user"}
      </span>
    )},
    { key: "createdAt", label: "Joined", render: (r: any) => r.createdAt ? new Date(r.createdAt).toLocaleDateString() : "—" },
    { key: "refreshToken", label: "Session", render: (r: any) => (
      <span className={`text-[10px] ${r.refreshToken ? "text-[#34a853]" : "text-[#9aa0a6]"}`}>
        {r.refreshToken ? "● Active" : "○ None"}
      </span>
    )},
  ];

  const pages = Math.ceil(total / 20);

  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-lg font-bold text-[#202124]">User Management</h1>
          <p className="text-xs text-[#9aa0a6]">{total} registered users</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#9aa0a6] bg-[#fef7e0] border border-[#fbbc04]/30 px-2 py-1 rounded-lg">
            JWT auth required for mutations
          </span>
        </div>
      </div>
      <AdminTable columns={cols} data={data} loading={loading} emptyText="No users yet — register at /signin" />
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
