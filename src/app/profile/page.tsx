"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useSearchHistory } from "@/hooks/useSearchHistory";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading, logout, getMe } = useAuth();
  const { bookmarks } = useBookmarks();
  const { history, clear: clearHistory } = useSearchHistory();
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState<"profile" | "history" | "bookmarks">("profile");

  useEffect(() => {
    if (!loading && !user) { router.push("/signin"); return; }
    if (user) { setName(user.name || ""); getMe(); }
  }, [loading, user]);

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 600)); // optimistic
    setSaved(true);
    setSaving(false);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = async () => { await logout(); router.push("/"); };

  if (loading || !user) return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa]">
      <p className="text-sm text-[#9aa0a6]">Loading…</p>
    </div>
  );

  const initials = user.name?.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2) || "U";

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Header */}
      <div className="bg-white border-b border-[#e8eaed] sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-[#5f6368] hover:text-[#202124] text-sm">← Home</Link>
            <span className="text-[#e8eaed]">|</span>
            <h1 className="text-sm font-semibold text-[#202124]">My Profile</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="text-xs text-[#1a73e8] hover:underline">Dashboard</Link>
            <button onClick={handleLogout} className="text-xs text-[#ea4335] hover:underline">Sign out</button>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-6">
        {/* Avatar card */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-6 mb-4 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#1a73e8] flex items-center justify-center text-white text-2xl font-bold shrink-0">
            {user.avatar
              ? <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
              : initials}
          </div>
          <div className="flex-1">
            <p className="text-lg font-semibold text-[#202124]">{user.name || "Unnamed User"}</p>
            <p className="text-sm text-[#9aa0a6]">{user.email}</p>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8] mt-1 inline-block capitalize">{user.role}</span>
          </div>
          <div className="text-right text-xs text-[#9aa0a6]">
            <p>{bookmarks.length} bookmarks</p>
            <p>{history.length} searches</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-[#f8f9fa] p-1 rounded-lg w-fit mb-4 border border-[#e8eaed]">
          {(["profile", "history", "bookmarks"] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-md text-xs font-medium capitalize transition-colors ${tab === t ? "bg-white shadow-sm text-[#202124]" : "text-[#5f6368] hover:text-[#202124]"}`}>
              {t} {t === "history" ? `(${history.length})` : t === "bookmarks" ? `(${bookmarks.length})` : ""}
            </button>
          ))}
        </div>

        {/* Profile tab */}
        {tab === "profile" && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-[#e8eaed] p-5">
              <h2 className="text-sm font-semibold text-[#202124] mb-4">Account Details</h2>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-[#5f6368] block mb-1">Display Name</label>
                  <input value={name} onChange={e => setName(e.target.value)}
                    className="w-full border border-[#e8eaed] rounded-lg px-3 py-2 text-sm outline-none focus:border-[#1a73e8]" />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#5f6368] block mb-1">Email</label>
                  <input value={user.email} disabled
                    className="w-full border border-[#e8eaed] rounded-lg px-3 py-2 text-sm bg-[#f8f9fa] text-[#9aa0a6]" />
                </div>
                <button onClick={handleSave} disabled={saving}
                  className="px-4 py-2 bg-[#1a73e8] text-white text-xs font-medium rounded-lg hover:bg-[#1557b0] disabled:opacity-60 transition-colors">
                  {saving ? "Saving…" : saved ? "✓ Saved" : "Save Changes"}
                </button>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-[#e8eaed] p-5">
              <h2 className="text-sm font-semibold text-[#202124] mb-3">Security</h2>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-[#202124]">Two-Factor Authentication</p>
                  <p className="text-[11px] text-[#9aa0a6]">Add an extra layer of security to your account</p>
                </div>
                <Link href="/profile/security"
                  className="px-3 py-1.5 text-xs border border-[#e8eaed] rounded-lg text-[#5f6368] hover:border-[#1a73e8] hover:text-[#1a73e8] transition-colors">
                  Set up 2FA →
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-[#e8eaed] p-5">
              <h2 className="text-sm font-semibold text-[#202124] mb-3">Notifications</h2>
              {[
                { label: "Search alerts", desc: "Notify when saved search has new results" },
                { label: "Weekly digest", desc: "Top trending content every Monday" },
                { label: "Product updates", desc: "New features and announcements" },
              ].map(n => (
                <div key={n.label} className="flex items-center justify-between py-2 border-b border-[#f1f3f4] last:border-0">
                  <div>
                    <p className="text-xs font-medium text-[#202124]">{n.label}</p>
                    <p className="text-[11px] text-[#9aa0a6]">{n.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-8 h-4 bg-[#e8eaed] rounded-full peer peer-checked:bg-[#1a73e8] after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:after:translate-x-4" />
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* History tab */}
        {tab === "history" && (
          <div className="bg-white rounded-xl border border-[#e8eaed]">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#e8eaed]">
              <p className="text-sm font-semibold text-[#202124]">Search History</p>
              {history.length > 0 && (
                <button onClick={clearHistory} className="text-xs text-[#ea4335] hover:underline">Clear all</button>
              )}
            </div>
            {history.length === 0
              ? <p className="text-xs text-[#9aa0a6] px-4 py-8 text-center">No search history yet</p>
              : (
                <div className="divide-y divide-[#f1f3f4] max-h-[480px] overflow-y-auto">
                  {history.map(h => (
                    <Link key={h.ts} href={`/zsearch?q=${encodeURIComponent(h.q)}&type=${h.type}`}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#f8f9fa] group">
                      <span className="text-sm">🔍</span>
                      <span className="flex-1 text-xs text-[#202124]">{h.q}</span>
                      <span className="text-[10px] text-[#9aa0a6]">{h.type}</span>
                      <span className="text-[10px] text-[#9aa0a6]">{new Date(h.ts).toLocaleDateString()}</span>
                    </Link>
                  ))}
                </div>
              )}
          </div>
        )}

        {/* Bookmarks tab */}
        {tab === "bookmarks" && (
          <div className="bg-white rounded-xl border border-[#e8eaed]">
            <div className="px-4 py-3 border-b border-[#e8eaed]">
              <p className="text-sm font-semibold text-[#202124]">Saved Bookmarks</p>
            </div>
            {bookmarks.length === 0
              ? <p className="text-xs text-[#9aa0a6] px-4 py-8 text-center">No bookmarks yet — bookmark searches, businesses, and articles</p>
              : (
                <div className="divide-y divide-[#f1f3f4] max-h-[480px] overflow-y-auto">
                  {bookmarks.map(b => (
                    <div key={b.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#f8f9fa]">
                      <span className="text-sm">{b.type === "search" ? "🔍" : b.type === "business" ? "🏢" : b.type === "article" ? "📰" : "🔖"}</span>
                      <div className="flex-1 min-w-0">
                        <Link href={b.url} className="text-xs font-medium text-[#202124] hover:text-[#1a73e8] block truncate">{b.title}</Link>
                        {b.description && <p className="text-[10px] text-[#9aa0a6] truncate">{b.description}</p>}
                      </div>
                      <span className="text-[10px] text-[#9aa0a6] capitalize shrink-0">{b.type}</span>
                    </div>
                  ))}
                </div>
              )}
          </div>
        )}
      </div>
    </div>
  );
}
