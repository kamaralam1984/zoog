"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "next/link";
import { ExternalLink, Globe, Clock, Star, Filter, ChevronDown, Loader2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SearchBar from "@/components/home/SearchBar";
import { SEARCH_CATEGORIES } from "@/lib/utils";
import { useSearch, useKnowledgePanel } from "@/hooks/useSearch";

function SearchContent() {
  const params = useSearchParams();
  const query = params.get("q") || "";
  const type = params.get("type") || "web";
  const [activeType, setActiveType] = useState(type);
  const [page, setPage] = useState(1);

  const { data, loading, error } = useSearch(query, activeType, page);
  const panel = useKnowledgePanel(query);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="border-b border-[#dadce0] py-4 px-6">
        <div className="max-w-3xl"><SearchBar /></div>
      </div>

      <div className="border-b border-[#dadce0] px-6">
        <div className="max-w-3xl flex items-center gap-1 overflow-x-auto">
          {SEARCH_CATEGORIES.map((cat) => (
            <button key={cat} onClick={() => { setActiveType(cat.toLowerCase()); setPage(1); }}
              className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeType === cat.toLowerCase()
                  ? "border-[#1a73e8] text-[#1a73e8]"
                  : "border-transparent text-[#5f6368] hover:text-[#202124]"
              }`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 max-w-[900px] mx-auto w-full px-6 py-6">
        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-[#5f6368]">
            {loading ? "Searching..." : data
              ? <>About <span className="font-medium text-[#202124]">{data.total?.toLocaleString()}</span> results for &quot;<strong>{query}</strong>&quot; — {data.source || ""}</>
              : `Search for "${query}"`}
          </p>
          <button className="flex items-center gap-1.5 px-4 py-2 border border-[#dadce0] rounded-full text-sm text-[#5f6368] hover:bg-[#f1f3f4] transition-colors">
            <Filter size={14} /> Filters <ChevronDown size={14} />
          </button>
        </div>

        {/* Knowledge Panel (Wikipedia) */}
        {panel?.panel && (
          <div className="mb-6 p-5 bg-[#f8f9fa] rounded-2xl border border-[#dadce0] flex gap-6">
            <div className="flex-1">
              <h2 className="text-2xl font-semibold text-[#202124] mb-1">{panel.panel.title}</h2>
              {panel.panel.description && <p className="text-sm text-[#1a73e8] mb-2">{panel.panel.description}</p>}
              <p className="text-sm text-[#5f6368] leading-relaxed">{panel.panel.summary?.slice(0, 300)}...</p>
              {panel.panel.url && (
                <Link href={panel.panel.url} target="_blank" className="text-xs text-[#1a73e8] mt-2 inline-block hover:underline">
                  Read more on Wikipedia →
                </Link>
              )}
            </div>
            {panel.panel.thumbnail && (
              <img src={panel.panel.thumbnail} alt={panel.panel.title}
                className="w-32 h-32 object-cover rounded-xl shrink-0" />
            )}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin text-[#1a73e8]" />
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div className="text-center py-12 text-[#ea4335]">{error}</div>
        )}

        {/* Results */}
        {!loading && data?.results && (
          <div className="space-y-6">
            {data.results.map((result: any, i: number) => (
              <div key={i} className="group">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-5 h-5 rounded-full bg-[#f1f3f4] flex items-center justify-center">
                    <Globe size={12} className="text-[#5f6368]" />
                  </div>
                  <span className="text-sm text-[#5f6368]">{result.domain || result.repo || result.source}</span>
                </div>
                <Link href={result.url || "#"} target="_blank"
                  className="text-xl text-[#1a0dab] hover:underline group-hover:text-[#1a73e8] transition-colors leading-tight line-clamp-2">
                  {result.title}
                </Link>
                <p className="text-sm text-[#202124] leading-relaxed mt-1 line-clamp-2">{result.snippet || result.description}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-[#9aa0a6] flex-wrap">
                  {result.time && <span className="flex items-center gap-1"><Clock size={11} /> {new Date(result.time).toLocaleDateString()}</span>}
                  {result.citations !== undefined && <span className="flex items-center gap-1"><Star size={11} /> {result.citations} citations</span>}
                  {result.year && <span>Published {result.year}</span>}
                  {result.authors?.length > 0 && <span>{result.authors.slice(0,2).join(", ")}</span>}
                  {result.openAccess && <span className="text-[#34a853] font-medium">Open Access</span>}
                  <Link href={result.url || "#"} target="_blank"
                    className="flex items-center gap-1 hover:text-[#1a73e8] transition-colors">
                    <ExternalLink size={11} /> Visit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Source note */}
        {data?.note && (
          <div className="mt-6 p-3 bg-[#fef7e0] rounded-lg text-xs text-[#f29900] border border-[#fde9a4]">
            ℹ️ {data.note}
          </div>
        )}

        {/* Pagination */}
        {data?.results?.length > 0 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <span className="text-2xl font-bold logo-gradient">Z</span>
            {[1,2,3,4,5,6,7,8,9,10].map((n) => (
              <button key={n} onClick={() => setPage(n)}
                className={`w-9 h-9 rounded-full text-sm font-medium transition-colors ${
                  n === page ? "bg-[#1a73e8] text-white" : "text-[#1a73e8] hover:bg-[#e8f0fe]"
                }`}>{n}</button>
            ))}
            <button onClick={() => setPage(p => p + 1)} className="px-4 py-2 text-sm text-[#1a73e8] hover:bg-[#e8f0fe] rounded-full transition-colors">
              Next →
            </button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default function ZSearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-[#1a73e8]" size={32}/></div>}>
      <SearchContent />
    </Suspense>
  );
}
