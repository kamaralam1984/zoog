"use client";
import { useState, useEffect } from "react";
import AdminTable from "@/components/admin/AdminTable";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function KnowledgeGraphAdmin() {
  const [nodes, setNodes] = useState<any[]>([]);
  const [edges, setEdges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"nodes" | "edges">("nodes");
  const [search, setSearch] = useState("");

  useEffect(() => {
    Promise.all([
      fetch(`${API}/graph/nodes?limit=50`).then(r => r.json()).catch(() => ({ data: [] })),
      fetch(`${API}/graph/edges?limit=50`).then(r => r.json()).catch(() => ({ data: [] })),
    ]).then(([n, e]) => {
      setNodes(n.data ?? n ?? []);
      setEdges(e.data ?? e ?? []);
      setLoading(false);
    });
  }, []);

  const nodeCols = [
    { key: "id", label: "ID", render: (r: any) => <span className="font-mono text-[10px] text-[#9aa0a6]">{String(r.id ?? "").slice(0, 10)}…</span> },
    { key: "label", label: "Label" },
    { key: "type", label: "Type", render: (r: any) => (
      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[#e8f0fe] text-[#1a73e8]">{r.type ?? "node"}</span>
    )},
    { key: "properties", label: "Properties", render: (r: any) =>
      <span className="text-[10px] text-[#9aa0a6] truncate block max-w-[180px]">{JSON.stringify(r.properties ?? {})}</span> },
  ];

  const edgeCols = [
    { key: "from", label: "From", render: (r: any) => <span className="font-mono text-[10px]">{String(r.from ?? r.sourceId ?? "").slice(0, 10)}</span> },
    { key: "to", label: "To", render: (r: any) => <span className="font-mono text-[10px]">{String(r.to ?? r.targetId ?? "").slice(0, 10)}</span> },
    { key: "relation", label: "Relation", render: (r: any) => (
      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-[#e6f4ea] text-[#34a853]">{r.relation ?? r.type ?? "—"}</span>
    )},
    { key: "weight", label: "Weight" },
  ];

  const filteredNodes = nodes.filter(n =>
    !search || JSON.stringify(n).toLowerCase().includes(search.toLowerCase())
  );
  const filteredEdges = edges.filter(e =>
    !search || JSON.stringify(e).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-6xl">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-lg font-bold text-[#202124]">Knowledge Graph Editor</h1>
          <p className="text-xs text-[#9aa0a6]">{nodes.length} nodes · {edges.length} edges</p>
        </div>
        <input
          className="border border-[#e8eaed] rounded-lg px-3 py-1.5 text-xs outline-none focus:border-[#1a73e8] w-48"
          placeholder="Filter..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-4 bg-[#f8f9fa] p-1 rounded-lg w-fit">
        {(["nodes", "edges"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors ${tab === t ? "bg-white shadow-sm text-[#202124]" : "text-[#5f6368] hover:text-[#202124]"}`}>
            {t === "nodes" ? `Nodes (${nodes.length})` : `Edges (${edges.length})`}
          </button>
        ))}
      </div>

      {tab === "nodes"
        ? <AdminTable columns={nodeCols} data={filteredNodes} loading={loading} emptyText="No graph nodes found — backend graph service may need data" />
        : <AdminTable columns={edgeCols} data={filteredEdges} loading={loading} emptyText="No graph edges found" />
      }
    </div>
  );
}
