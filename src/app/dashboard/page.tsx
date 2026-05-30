"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useSearchHistory } from "@/hooks/useSearchHistory";
import { PRODUCTS } from "@/lib/utils";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

const QUICK_PRODUCTS = PRODUCTS.slice(0, 8);

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const { bookmarks } = useBookmarks();
  const { history } = useSearchHistory();
  const [trends, setTrends] = useState<any[]>([]);
  const [searchQ, setSearchQ] = useState("");
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  useEffect(() => {
    if (!loading && !user) { router.push("/signin"); }
  }, [loading, user]);

  useEffect(() => {
    fetch(`${API}/trends`).then(r => r.json()).then(d => setTrends(d?.trends?.slice(0, 5) || [])).catch(() => {});
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQ.trim()) router.push(`/zsearch?q=${encodeURIComponent(searchQ)}`);
  };

  const handleLogout = async () => { await logout(); router.push("/"); };

  if (loading || !user) return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa]">
      <p className="text-sm text-[#9aa0a6]">Loading…</p>
    </div>
  );

  const initials = user.name?.split(" ").map((w: string) => w[0]).join("").toUpperCase().slice(0, 2) || "U";
  const recentSearches = history.slice(0, 6);
  const recentBookmarks = bookmarks.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Header */}
      <div className="bg-white border-b border-[#e8eaed] sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <img src="/zoogel-logo.png" alt="Zoogel" className="w-7 h-7 object-contain" />
            <span className="text-sm font-semibold text-[#202124]">Dashboard</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/profile" className="flex items-center gap-2 hover:bg-[#f8f9fa] px-2 py-1 rounded-lg">
              <div className="w-7 h-7 rounded-full bg-[#1a73e8] flex items-center justify-center text-white text-xs font-bold">{initials}</div>
              <span className="text-xs text-[#5f6368]">{user.name || user.email}</span>
            </Link>
            <button onClick={handleLogout} className="text-xs text-[#9aa0a6] hover:text-[#ea4335] transition-colors">Sign out</button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6">
        {/* Greeting + search */}
        <div className="bg-white rounded-2xl border border-[#e8eaed] p-6 mb-5">
          <h1 className="text-xl font-bold text-[#202124] mb-1">{greeting}, {user.name?.split(" ")[0] || "there"} 👋</h1>
          <p className="text-sm text-[#9aa0a6] mb-4">What would you like to discover today?</p>
          <form onSubmit={handleSearch} className="flex gap-2">
            <input value={searchQ} onChange={e => setSearchQ(e.target.value)}
              placeholder="Search anything…"
              className="flex-1 border border-[#e8eaed] rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#1a73e8] transition-colors" />
            <button type="submit"
              className="px-5 py-2.5 bg-[#1a73e8] text-white text-sm font-medium rounded-xl hover:bg-[#1557b0] transition-colors">
              Search
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
          {/* Recent searches */}
          <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-[#202124]">Recent Searches</p>
              <Link href="/profile?tab=history" className="text-[11px] text-[#1a73e8] hover:underline">View all</Link>
            </div>
            {recentSearches.length === 0
              ? <p className="text-xs text-[#9aa0a6]">No searches yet</p>
              : (
                <div className="space-y-1">
                  {recentSearches.map(h => (
                    <Link key={h.ts} href={`/zsearch?q=${encodeURIComponent(h.q)}`}
                      className="flex items-center gap-2 py-1.5 hover:bg-[#f8f9fa] rounded-lg px-1 group">
                      <span className="text-xs">🔍</span>
                      <span className="text-xs text-[#202124] flex-1 truncate group-hover:text-[#1a73e8]">{h.q}</span>
                    </Link>
                  ))}
                </div>
              )}
          </div>

          {/* Bookmarks */}
          <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-[#202124]">Bookmarks</p>
              <Link href="/profile?tab=bookmarks" className="text-[11px] text-[#1a73e8] hover:underline">View all</Link>
            </div>
            {recentBookmarks.length === 0
              ? <p className="text-xs text-[#9aa0a6]">No bookmarks saved yet</p>
              : (
                <div className="space-y-1">
                  {recentBookmarks.map(b => (
                    <Link key={b.id} href={b.url}
                      className="flex items-center gap-2 py-1.5 hover:bg-[#f8f9fa] rounded-lg px-1 group">
                      <span className="text-xs">{b.type === "business" ? "🏢" : b.type === "article" ? "📰" : "🔖"}</span>
                      <span className="text-xs text-[#202124] flex-1 truncate group-hover:text-[#1a73e8]">{b.title}</span>
                    </Link>
                  ))}
                </div>
              )}
          </div>

          {/* Trending */}
          <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
            <p className="text-sm font-semibold text-[#202124] mb-3">🔥 Trending</p>
            {trends.length === 0
              ? <p className="text-xs text-[#9aa0a6]">Loading trends…</p>
              : (
                <div className="space-y-1">
                  {trends.map((t: any, i: number) => (
                    <Link key={i} href={`/zsearch?q=${encodeURIComponent(t.topic)}`}
                      className="flex items-center gap-2 py-1.5 hover:bg-[#f8f9fa] rounded-lg px-1 group">
                      <span className="text-[10px] text-[#9aa0a6] w-4">{t.rank}</span>
                      <span className="text-xs text-[#202124] flex-1 truncate group-hover:text-[#1a73e8]">{t.topic}</span>
                      <span className="text-[10px] text-[#34a853]">↑</span>
                    </Link>
                  ))}
                </div>
              )}
          </div>
        </div>

        {/* Quick access products */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-sm font-semibold text-[#202124] mb-3">Quick Access</p>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {QUICK_PRODUCTS.map(p => (
              <Link key={p.id} href={p.href}
                className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-[#f8f9fa] transition-colors text-center">
                <span className="text-xl">{p.icon}</span>
                <span className="text-[10px] text-[#5f6368]">{p.name}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          {[
            { label: "Total Searches", value: history.length, icon: "🔍", href: "/profile" },
            { label: "Bookmarks Saved", value: bookmarks.length, icon: "🔖", href: "/profile" },
            { label: "Products Available", value: PRODUCTS.length, icon: "🚀", href: "/products" },
          ].map(s => (
            <Link key={s.label} href={s.href}
              className="bg-white rounded-xl border border-[#e8eaed] p-4 hover:shadow-sm transition-shadow">
              <div className="text-2xl mb-1">{s.icon}</div>
              <p className="text-2xl font-bold text-[#202124]">{s.value}</p>
              <p className="text-xs text-[#9aa0a6]">{s.label}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
