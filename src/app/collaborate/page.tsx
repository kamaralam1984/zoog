"use client";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const PRODUCTS = [
  {
    name: "ZDocs",
    emoji: "📄",
    href: "/zdocs",
    color: "#1a73e8",
    bg: "#e8f0fe",
    desc: "Real-time collaborative document editing with AI writing assistance, version history, and live cursors.",
    features: ["Live multi-user editing", "AI writing assistant", "Version history & restore", "Comments & suggestions", "Export to PDF / DOCX"],
  },
  {
    name: "ZSheets",
    emoji: "📊",
    href: "/zsheets",
    color: "#34a853",
    bg: "#e6f4ea",
    desc: "Collaborative spreadsheets with real-time data sync, formula support, and AI-powered data analysis.",
    features: ["Real-time cell sync", "500+ formulas", "AI data insights", "Chart builder", "CSV / XLSX import & export"],
  },
  {
    name: "ZSlides",
    emoji: "🎨",
    href: "/zslides",
    color: "#ea4335",
    bg: "#fce8e6",
    desc: "Collaborative presentation builder with live co-editing, slide templates, and presenter mode.",
    features: ["Multi-user slide editing", "50+ templates", "Presenter view", "Embed videos & charts", "Export to PPTX / PDF"],
  },
];

const COLLAB_FEATURES = [
  {
    icon: "👥",
    title: "Live Cursors & Presence",
    desc: "See exactly where every teammate is in real time. Named cursors with colour coding make it easy to collaborate without confusion.",
  },
  {
    icon: "💬",
    title: "Comments & Threads",
    desc: "Leave inline comments anywhere in a document, sheet, or slide. Resolve threads, @mention teammates, and track discussions.",
  },
  {
    icon: "🔄",
    title: "Conflict-Free Sync",
    desc: "Built on CRDT (Conflict-free Replicated Data Types) technology — changes merge automatically with no conflicts, even on slow connections.",
  },
  {
    icon: "📜",
    title: "Version History",
    desc: "Every change is saved automatically. Browse the full edit history and restore any previous version with one click.",
  },
  {
    icon: "🔐",
    title: "Granular Permissions",
    desc: "Share as View Only, Comment, or Edit. Set expiry dates on links. Revoke access instantly from the sharing panel.",
  },
  {
    icon: "🔔",
    title: "Activity Notifications",
    desc: "Get notified when someone edits, comments, or mentions you. Configure per-document notification preferences.",
  },
  {
    icon: "📱",
    title: "Works on Any Device",
    desc: "Full collaboration features on desktop, tablet, and mobile browsers. No app install required — just open and start working.",
  },
  {
    icon: "🔗",
    title: "Shareable Links",
    desc: "Generate a shareable link with one click. Set password protection, viewer limits, and automatic expiry for sensitive documents.",
  },
];

const USE_CASES = [
  { emoji: "🏢", title: "Remote Teams", desc: "Teams across India and the world edit the same document simultaneously — no version confusion, no emailing files back and forth." },
  { emoji: "🚀", title: "Startup Decks", desc: "Co-founders build pitch decks together in ZSlides in real time, with investors commenting directly on slides before the meeting." },
  { emoji: "📊", title: "Finance & Analysis", desc: "Finance teams work on shared ZSheets models simultaneously — one person updates assumptions while another rebuilds charts live." },
  { emoji: "🎓", title: "Education", desc: "Teachers and students collaborate on ZDocs assignments. Teachers leave inline feedback; students can see suggestions in real time." },
];

export default function CollaboratePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-r from-[#202124] to-[#37474F] py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-xs px-3 py-1 rounded-full mb-4">
            ⚡ Real-time Collaboration — Live
          </div>
          <h1 className="text-4xl font-black text-white mb-4">
            Work Together, Instantly
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Real-time collaboration across ZDocs, ZSheets, and ZSlides. Live cursors, instant sync, comments, version history — everything your team needs to create together.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/zdocs" className="px-6 py-3 bg-[#1a73e8] text-white font-bold rounded-full hover:bg-[#1557b0] transition-colors">
              Open ZDocs
            </Link>
            <Link href="/zsheets" className="px-6 py-3 bg-white/10 text-white font-semibold rounded-full border border-white/30 hover:bg-white/20 transition-colors">
              Open ZSheets →
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-[#e8eaed] py-5">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: "Active Collaborators", value: "24K+", color: "#1a73e8" },
            { label: "Documents Created", value: "180K+", color: "#34a853" },
            { label: "Edits Per Day", value: "2.4M+", color: "#ea4335" },
            { label: "Avg Sync Latency", value: "<50ms", color: "#f29900" },
          ].map(s => (
            <div key={s.label}>
              <p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-[#9aa0a6] mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-12">

        {/* Products */}
        <section>
          <h2 className="text-xl font-bold text-[#202124] mb-5">Collaborative Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PRODUCTS.map(p => (
              <div key={p.name} className="bg-white rounded-2xl border border-[#e8eaed] p-6 hover:shadow-md transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: p.bg }}>
                    {p.emoji}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#202124]">{p.name}</h3>
                    <p className="text-[10px]" style={{ color: p.color }}>Real-time collaboration</p>
                  </div>
                </div>
                <p className="text-xs text-[#5f6368] leading-relaxed mb-4">{p.desc}</p>
                <ul className="space-y-1.5 mb-5">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs text-[#5f6368]">
                      <span style={{ color: p.color }} className="font-bold">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={p.href}
                  className="block text-center py-2.5 rounded-xl text-sm font-semibold text-white transition-colors"
                  style={{ background: p.color }}>
                  Open {p.name} →
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Collaboration Features */}
        <section>
          <h2 className="text-xl font-bold text-[#202124] mb-2">Built for Real Collaboration</h2>
          <p className="text-sm text-[#5f6368] mb-6">Every feature designed for teams that work fast and need to stay in sync.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {COLLAB_FEATURES.map(f => (
              <div key={f.title} className="bg-white rounded-2xl border border-[#e8eaed] p-4 hover:shadow-sm transition-all">
                <div className="text-2xl mb-2">{f.icon}</div>
                <p className="text-sm font-bold text-[#202124] mb-1">{f.title}</p>
                <p className="text-xs text-[#5f6368] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Use Cases */}
        <section className="bg-white rounded-2xl border border-[#e8eaed] p-6">
          <h2 className="text-xl font-bold text-[#202124] mb-5">Who Uses Real-time Collaboration?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {USE_CASES.map(u => (
              <div key={u.title} className="flex items-start gap-4">
                <div className="text-3xl shrink-0">{u.emoji}</div>
                <div>
                  <p className="text-sm font-bold text-[#202124] mb-1">{u.title}</p>
                  <p className="text-xs text-[#5f6368] leading-relaxed">{u.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="bg-gradient-to-r from-[#1a73e8] to-[#0d47a1] rounded-2xl p-8 text-white">
          <h2 className="text-xl font-bold mb-6 text-center">How Real-time Sync Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: "01", title: "CRDT Engine", desc: "Changes are encoded as operations using Conflict-free Replicated Data Types, ensuring every edit merges correctly regardless of order or connectivity." },
              { step: "02", title: "WebSocket Broadcast", desc: "Operations stream to all connected clients over WebSockets with sub-50ms latency. Offline edits queue and sync the moment connection resumes." },
              { step: "03", title: "Instant Render", desc: "Each client applies incoming operations to their local state and renders the change immediately — no page reloads, no overwrite conflicts." },
            ].map(h => (
              <div key={h.step} className="text-center">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-sm font-black mx-auto mb-3">{h.step}</div>
                <p className="text-sm font-bold mb-2">{h.title}</p>
                <p className="text-xs text-blue-100 leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: "Start a ZDoc", href: "/zdocs", color: "#1a73e8", bg: "#e8f0fe" },
            { label: "Open ZSheets", href: "/zsheets", color: "#34a853", bg: "#e6f4ea" },
            { label: "Build a ZSlide", href: "/zslides", color: "#ea4335", bg: "#fce8e6" },
          ].map(cta => (
            <Link key={cta.label} href={cta.href}
              className="block text-center py-4 px-4 rounded-2xl border text-sm font-bold transition-all hover:shadow-md"
              style={{ background: cta.bg, color: cta.color, borderColor: cta.color + "30" }}>
              {cta.label} →
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
