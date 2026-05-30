"use client";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const FEATURES = [
  { icon: "🔍", title: "Instant ZSearch", desc: "Hit Alt+Z anywhere on the web to open ZSearch. Search the full web, news, businesses, and software without leaving your current tab." },
  { icon: "🤖", title: "Golu AI Sidebar", desc: "Open the Golu AI assistant as a floating sidebar on any page. Summarise articles, ask questions about page content, and get AI answers instantly." },
  { icon: "📰", title: "News Overlay", desc: "See ZNews headlines and trending topics in a non-intrusive overlay while you browse. Stay informed without switching tabs." },
  { icon: "🔖", title: "One-Click Save", desc: "Save any page, article, or product to your Zoogel Collections with one click. Access everything from your ZDrive dashboard." },
  { icon: "📊", title: "Business Lookup", desc: "Right-click any company name on any webpage to instantly pull up its Zoogel Business profile — funding, team size, contacts, and rating." },
  { icon: "🌐", title: "Smart Address Bar", desc: "Type 'z ' in Chrome/Firefox address bar to search Zoogel directly. Full ZSearch results without opening a new tab." },
  { icon: "🛡️", title: "Privacy Shield", desc: "Blocks trackers, ads, and third-party cookies automatically. See a privacy score for every site you visit." },
  { icon: "⚡", title: "Page Speed Insights", desc: "See Core Web Vitals, load time, and performance tips for any page powered by Zoogel's analysis engine." },
];

const HOW_TO_INSTALL = [
  { step: "01", browser: "Chrome", icon: "🌐", desc: "Click 'Add to Chrome' → click 'Add Extension' in the popup → pin Zoogel from the Extensions menu." },
  { step: "02", browser: "Firefox", icon: "🦊", desc: "Click 'Add to Firefox' → click 'Add' in the permission dialog → Zoogel icon appears in your toolbar." },
  { step: "03", browser: "Sign In", icon: "🔑", desc: "Click the Zoogel extension icon and sign in with your account to sync saved pages, AI history, and preferences." },
  { step: "04", browser: "Customise", icon: "⚙️", desc: "Open extension settings to choose your default search, toggle features, and set keyboard shortcuts." },
];

const STATS = [
  { label: "Chrome Users", value: "84K+", color: "#1a73e8" },
  { label: "Firefox Users", value: "21K+", color: "#f29900" },
  { label: "Avg Rating", value: "4.8★", color: "#34a853" },
  { label: "Pages Saved Daily", value: "340K+", color: "#ea4335" },
];

const PERMISSIONS = [
  { perm: "Read page content", reason: "Required for Golu AI to summarise and answer questions about the current page." },
  { perm: "Access browsing history", reason: "Used only locally to power smart suggestions. Never sent to our servers." },
  { perm: "Manage downloads", reason: "Allows saving pages and assets to ZDrive with one click." },
  { perm: "Network requests", reason: "Needed to call Zoogel APIs for search, news, and business lookup features." },
];

export default function ExtensionPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-r from-[#1a73e8] to-[#0d47a1] py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 text-white/90 text-xs px-3 py-1 rounded-full mb-4">
            🧩 Browser Extension — v2.4.1
          </div>
          <h1 className="text-4xl font-black text-white mb-4">Zoogel Everywhere You Browse</h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">
            Bring the full power of Zoogel — search, AI, news, business lookup, and privacy — to every tab. Works on Chrome and Firefox.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/signin"
              className="flex items-center gap-2 px-6 py-3 bg-white text-[#1a73e8] font-bold rounded-full hover:bg-blue-50 transition-colors text-sm">
              <span>🌐</span> Add to Chrome — Free
            </Link>
            <Link href="/signin"
              className="flex items-center gap-2 px-6 py-3 bg-white/15 text-white font-semibold rounded-full border border-white/40 hover:bg-white/25 transition-colors text-sm">
              <span>🦊</span> Add to Firefox
            </Link>
          </div>
          <p className="text-blue-200 text-xs mt-4">No credit card required · Free forever · 105K+ installs</p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-[#e8eaed] py-5">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map(s => (
            <div key={s.label}>
              <p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-[#9aa0a6] mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-12">

        {/* Features */}
        <section>
          <h2 className="text-xl font-bold text-[#202124] mb-2">Everything the Extension Can Do</h2>
          <p className="text-sm text-[#5f6368] mb-6">8 powerful features built into one lightweight extension — under 2MB, no slowdowns.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map(f => (
              <div key={f.title} className="bg-white rounded-2xl border border-[#e8eaed] p-5 hover:shadow-md transition-all">
                <div className="text-2xl mb-3">{f.icon}</div>
                <p className="text-sm font-bold text-[#202124] mb-1.5">{f.title}</p>
                <p className="text-xs text-[#5f6368] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How to Install */}
        <section className="bg-white rounded-2xl border border-[#e8eaed] p-8">
          <h2 className="text-xl font-bold text-[#202124] mb-6 text-center">Install in 60 Seconds</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_TO_INSTALL.map(h => (
              <div key={h.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-[#e8f0fe] flex items-center justify-center text-xl mx-auto mb-3">{h.icon}</div>
                <p className="text-[10px] font-bold text-[#9aa0a6] mb-1">STEP {h.step}</p>
                <p className="text-sm font-bold text-[#202124] mb-2">{h.browser}</p>
                <p className="text-xs text-[#5f6368] leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Keyboard Shortcuts */}
        <section className="bg-[#f8f9fa] rounded-2xl border border-[#e8eaed] p-6">
          <h2 className="text-lg font-bold text-[#202124] mb-4">Keyboard Shortcuts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { key: "Alt + Z", action: "Open ZSearch overlay" },
              { key: "Alt + G", action: "Open Golu AI sidebar" },
              { key: "Alt + N", action: "Open ZNews headlines" },
              { key: "Alt + S", action: "Save current page to ZDrive" },
              { key: "Alt + B", action: "Business lookup for selected text" },
              { key: "Ctrl + Shift + Z", action: "Toggle privacy shield" },
            ].map(s => (
              <div key={s.key} className="flex items-center justify-between bg-white rounded-xl p-3 border border-[#e8eaed]">
                <span className="text-xs text-[#5f6368]">{s.action}</span>
                <kbd className="px-2 py-1 bg-[#f1f3f4] border border-[#dadce0] rounded text-xs font-mono text-[#202124]">{s.key}</kbd>
              </div>
            ))}
          </div>
        </section>

        {/* Permissions */}
        <section className="bg-white rounded-2xl border border-[#e8eaed] p-6">
          <h2 className="text-lg font-bold text-[#202124] mb-2">Permissions — Why We Need Them</h2>
          <p className="text-sm text-[#5f6368] mb-4">We only request what we need. Your data is never sold or shared with third parties.</p>
          <div className="space-y-3">
            {PERMISSIONS.map(p => (
              <div key={p.perm} className="flex items-start gap-3 p-3 bg-[#f8f9fa] rounded-xl">
                <span className="text-[#34a853] font-bold shrink-0 mt-0.5">🔐</span>
                <div>
                  <p className="text-sm font-semibold text-[#202124]">{p.perm}</p>
                  <p className="text-xs text-[#5f6368] mt-0.5">{p.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-[#1a73e8] to-[#0d47a1] rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-black mb-2">Ready to Supercharge Your Browser?</h2>
          <p className="text-blue-100 text-sm mb-6 max-w-xl mx-auto">
            Free forever. No account required for basic features. Sign in to unlock AI, sync, and collections.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/signin" className="px-6 py-3 bg-white text-[#1a73e8] font-bold rounded-full hover:bg-blue-50 text-sm">
              🌐 Add to Chrome — Free
            </Link>
            <Link href="/signin" className="px-6 py-3 bg-white/20 text-white font-semibold rounded-full border border-white/30 hover:bg-white/30 text-sm">
              🦊 Add to Firefox
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
