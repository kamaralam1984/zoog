"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Network, Building2, Rocket, Monitor, Users, MapPin, Package, Tag, Globe, Newspaper, Layers, Loader2, ArrowRight, RefreshCw, X } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import api from "@/lib/api";

const NODE_TYPES = [
  { key: "company",  label: "Companies",  icon: Building2, color: "#1a73e8" },
  { key: "startup",  label: "Startups",   icon: Rocket,    color: "#ea4335" },
  { key: "software", label: "Software",   icon: Monitor,   color: "#4285f4" },
  { key: "industry", label: "Industries", icon: Layers,    color: "#34a853" },
  { key: "location", label: "Locations",  icon: MapPin,    color: "#f29900" },
  { key: "product",  label: "Products",   icon: Package,   color: "#9334e6" },
  { key: "brand",    label: "Brands",     icon: Tag,       color: "#00acc1" },
  { key: "website",  label: "Websites",   icon: Globe,     color: "#e91e63" },
  { key: "news",     label: "News",       icon: Newspaper, color: "#ff5722" },
  { key: "creator",  label: "Creators",   icon: Users,     color: "#009688" },
  { key: "person",   label: "People",     icon: Users,     color: "#795548" },
];

const RELATION_COLORS: Record<string, string> = {
  part_of: "#34a853", located_in: "#f29900", competes_with: "#ea4335",
  built_by: "#1a73e8", founded_by: "#9334e6", works_at: "#00acc1",
};

export default function ZKnowledgePage() {
  const [searchQ, setSearchQ] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [activeType, setActiveType] = useState<string>("all");
  const [nodes, setNodes] = useState<any[]>([]);
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [loadingNode, setLoadingNode] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    api.graph.stats().then(setStats).catch(() => {});
  }, []);

  const fetchNodes = useCallback(async () => {
    setLoading(true);
    try {
      let data: any;
      if (searchQ) {
        data = await api.graph.search(searchQ, activeType === "all" ? undefined : activeType, 20);
        setNodes(data.nodes || []);
        setTotal(data.total || 0);
      } else if (activeType !== "all") {
        data = await api.graph.byType(activeType, page);
        setNodes(data.nodes || []);
        setTotal(data.total || 0);
      } else {
        // Show mix of all types
        const results = await Promise.allSettled(
          ["company", "startup", "software", "industry"].map(t => api.graph.byType(t, 1))
        );
        const all = results.flatMap(r => r.status === "fulfilled" ? (r.value as any).nodes || [] : []);
        setNodes(all.slice(0, 20));
        setTotal(all.length);
      }
    } catch { setNodes([]); }
    finally { setLoading(false); }
  }, [searchQ, activeType, page]);

  useEffect(() => { fetchNodes(); }, [fetchNodes]);

  const openNode = async (node: any) => {
    setLoadingNode(true);
    setSelectedNode({ node, neighbors: [], outEdges: [], inEdges: [] });
    try {
      const data: any = await api.graph.node(node.id);
      setSelectedNode(data);
    } catch { }
    finally { setLoadingNode(false); }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQ(searchInput);
    setPage(1);
    setActiveType("all");
  };

  const typeInfo = (type: string) => NODE_TYPES.find(t => t.key === type) || { color: "#9aa0a6", label: type, icon: Layers };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-[#1a73e8] to-[#0d47a1] py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-2">
            <Network size={32} /> ZKnowledge Graph
          </h1>
          <p className="text-blue-100 mb-5 text-sm">
            Explore entities and relationships across companies, startups, software, industries, locations and more
          </p>
          <form onSubmit={handleSearch} className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 max-w-2xl">
            <Search size={20} className="text-[#9aa0a6]" />
            <input type="text" value={searchInput} onChange={e => setSearchInput(e.target.value)}
              placeholder="Search entities — company, startup, industry, location..."
              className="flex-1 outline-none text-[#202124] placeholder-[#9aa0a6] text-sm" />
            <button type="submit" className="px-4 py-1.5 bg-[#1a73e8] text-white text-sm rounded-lg hover:bg-[#1557b0] transition-colors">Search</button>
          </form>
        </div>
      </div>

      {/* Stats */}
      {stats && (
        <div className="bg-white border-b border-[#dadce0] py-3">
          <div className="max-w-6xl mx-auto px-6 flex gap-6 overflow-x-auto">
            <div className="text-center shrink-0">
              <p className="text-xl font-bold text-[#1a73e8]">{stats.totalNodes}</p>
              <p className="text-xs text-[#5f6368]">Total Nodes</p>
            </div>
            <div className="text-center shrink-0">
              <p className="text-xl font-bold text-[#34a853]">{stats.totalEdges}</p>
              <p className="text-xs text-[#5f6368]">Relationships</p>
            </div>
            {NODE_TYPES.slice(0, 5).map(t => stats.byType?.[t.key] > 0 && (
              <div key={t.key} className="text-center shrink-0">
                <p className="text-xl font-bold" style={{ color: t.color }}>{stats.byType[t.key]}</p>
                <p className="text-xs text-[#5f6368]">{t.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-6 flex gap-6">

        {/* Left sidebar — type filter */}
        <div className="w-48 shrink-0 hidden lg:block">
          <div className="bg-white rounded-2xl border border-[#e8eaed] p-3 sticky top-6">
            <h3 className="text-xs font-semibold text-[#5f6368] uppercase tracking-wide mb-2 px-2">Entity Types</h3>
            <button onClick={() => { setActiveType("all"); setPage(1); }}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-colors mb-1 ${activeType === "all" ? "bg-[#e8f0fe] text-[#1a73e8]" : "text-[#5f6368] hover:bg-[#f8f9fa]"}`}>
              <Network size={14} /> All Entities
            </button>
            {NODE_TYPES.map(t => {
              const Icon = t.icon;
              return (
                <button key={t.key} onClick={() => { setActiveType(t.key); setPage(1); setSearchQ(""); setSearchInput(""); }}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors ${activeType === t.key ? "font-medium" : "text-[#5f6368] hover:bg-[#f8f9fa]"}`}
                  style={activeType === t.key ? { background: `${t.color}15`, color: t.color } : {}}>
                  <Icon size={13} /> {t.label}
                  {stats?.byType?.[t.key] > 0 && <span className="ml-auto text-[10px] text-[#9aa0a6]">{stats.byType[t.key]}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main: node grid */}
        <div className="flex-1 min-w-0">
          {searchQ && (
            <div className="flex items-center gap-2 mb-4">
              <p className="text-sm text-[#5f6368]">Results for <strong>"{searchQ}"</strong> · {total} found</p>
              <button onClick={() => { setSearchQ(""); setSearchInput(""); }} className="text-[#ea4335] text-xs hover:underline">Clear</button>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-20"><Loader2 size={28} className="animate-spin text-[#1a73e8]" /></div>
          ) : nodes.length === 0 ? (
            <div className="text-center py-20">
              <Network size={48} className="text-[#dadce0] mx-auto mb-4" />
              <p className="text-[#5f6368] mb-3">No entities found.</p>
              <button onClick={() => api.graph.rebuild().then(fetchNodes)}
                className="flex items-center gap-2 px-4 py-2 bg-[#1a73e8] text-white rounded-full text-sm mx-auto hover:bg-[#1557b0] transition-colors">
                <RefreshCw size={14} /> Build Graph from DB
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {nodes.map((node: any, i) => {
                const info = typeInfo(node.type);
                const Icon = info.icon as any;
                return (
                  <motion.button key={node.id || i}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                    onClick={() => openNode(node)}
                    className="text-left p-4 bg-white rounded-2xl border border-[#f1f3f4] hover:border-[#dadce0] hover:shadow-md transition-all group">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: `${info.color}15` }}>
                        <Icon size={18} style={{ color: info.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-[#202124] truncate group-hover:text-[#1a73e8]">{node.name}</p>
                        <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${info.color}15`, color: info.color }}>{info.label}</span>
                      </div>
                      <span className="text-xs text-[#9aa0a6] shrink-0">{node.connectionCount || 0} links</span>
                    </div>
                    {node.description && <p className="text-xs text-[#5f6368] line-clamp-2 mb-2">{node.description}</p>}
                    <div className="flex gap-3 text-xs text-[#9aa0a6]">
                      {node.location && <span>📍 {node.location.split(',')[0]}</span>}
                      {node.industry && <span>🏭 {node.industry}</span>}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          )}

          {nodes.length > 0 && !searchQ && (
            <div className="flex items-center justify-center gap-3 mt-8">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                className="px-4 py-2 text-sm text-[#1a73e8] border border-[#dadce0] rounded-full hover:bg-[#e8f0fe] disabled:opacity-40 transition-colors">← Prev</button>
              <span className="text-sm text-[#5f6368]">Page {page}</span>
              <button onClick={() => setPage(p => p + 1)} disabled={nodes.length < 20}
                className="px-4 py-2 text-sm text-[#1a73e8] border border-[#dadce0] rounded-full hover:bg-[#e8f0fe] disabled:opacity-40 transition-colors">Next →</button>
            </div>
          )}
        </div>
      </div>

      {/* Node detail drawer */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedNode(null)} />
            <motion.div className="relative bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl"
              initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}>
              <div className="p-6">
                {loadingNode ? (
                  <div className="flex justify-center py-10"><Loader2 size={28} className="animate-spin text-[#1a73e8]" /></div>
                ) : (
                  <>
                    <div className="flex items-start justify-between mb-5">
                      <div className="flex items-center gap-3">
                        {(() => { const info = typeInfo(selectedNode.node?.type || ""); const Icon = info.icon as any; return (
                          <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${info.color}15` }}>
                            <Icon size={22} style={{ color: info.color }} />
                          </div>
                        ); })()}
                        <div>
                          <h2 className="text-xl font-bold text-[#202124]">{selectedNode.node?.name}</h2>
                          <span className="text-sm text-[#9aa0a6]">{typeInfo(selectedNode.node?.type || "").label} · {selectedNode.node?.connectionCount || 0} connections</span>
                        </div>
                      </div>
                      <button onClick={() => setSelectedNode(null)} className="text-[#9aa0a6] hover:text-[#5f6368] p-1"><X size={20} /></button>
                    </div>

                    {selectedNode.node?.description && <p className="text-sm text-[#5f6368] mb-5 leading-relaxed">{selectedNode.node.description}</p>}

                    <div className="grid grid-cols-2 gap-3 mb-5">
                      {[["Location", selectedNode.node?.location, "📍"], ["Industry", selectedNode.node?.industry, "🏭"],
                        ["Website", selectedNode.node?.website, "🌐"]].filter(d => d[1]).map(([label, val, icon]) => (
                        <div key={label as string} className="bg-[#f8f9fa] rounded-xl p-3">
                          <p className="text-xs text-[#9aa0a6] mb-1">{icon} {label}</p>
                          {label === "Website"
                            ? <a href={val as string} target="_blank" rel="noopener noreferrer" className="text-xs text-[#1a73e8] hover:underline truncate block">{val}</a>
                            : <p className="text-xs font-medium text-[#202124]">{val}</p>}
                        </div>
                      ))}
                    </div>

                    {/* Relationships */}
                    {[...( selectedNode.outEdges || []), ...(selectedNode.inEdges || [])].length > 0 && (
                      <div className="mb-5">
                        <h3 className="text-sm font-semibold text-[#202124] mb-3">🔗 Relationships</h3>
                        <div className="space-y-2">
                          {[...(selectedNode.outEdges || []), ...(selectedNode.inEdges || [])].slice(0, 10).map((e: any) => {
                            const isOut = e.fromId === selectedNode.node?.id;
                            const other = isOut ? e.toName : e.fromName;
                            const color = RELATION_COLORS[e.relation] || "#9aa0a6";
                            return (
                              <div key={e.id} className="flex items-center gap-3 p-2.5 bg-[#f8f9fa] rounded-xl text-xs">
                                <span className="font-medium text-[#202124] truncate flex-1">{selectedNode.node?.name}</span>
                                <span className="px-2 py-0.5 rounded-full text-white text-[10px] shrink-0" style={{ background: color }}>{e.relation.replace(/_/g, ' ')}</span>
                                <span className="font-medium text-[#1a73e8] truncate flex-1 text-right">{other}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Neighbors */}
                    {(selectedNode.neighbors || []).length > 0 && (
                      <div>
                        <h3 className="text-sm font-semibold text-[#202124] mb-3">🕸️ Connected Entities</h3>
                        <div className="grid grid-cols-2 gap-2">
                          {(selectedNode.neighbors || []).slice(0, 8).map((n: any) => {
                            const info = typeInfo(n.type);
                            const Icon = info.icon as any;
                            return (
                              <button key={n.id} onClick={() => openNode(n)}
                                className="flex items-center gap-2 p-3 bg-[#f8f9fa] rounded-xl hover:bg-[#e8f0fe] transition-colors text-left">
                                <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${info.color}15` }}>
                                  <Icon size={13} style={{ color: info.color }} />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-[#202124] truncate">{n.name}</p>
                                  <p className="text-[10px] text-[#9aa0a6]">{info.label}</p>
                                </div>
                                <ArrowRight size={12} className="text-[#dadce0] ml-auto shrink-0" />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
