"use client";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const APP_FEATURES = [
  { icon: "🔍", title: "ZSearch on the Go", desc: "Full universal search — web, business, software, news, jobs — from your phone with AI-powered results and voice input." },
  { icon: "🤖", title: "Golu AI Assistant", desc: "Chat with Golu AI anywhere. Ask questions, get summaries, translate text, write content — all with voice support." },
  { icon: "📰", title: "Personalised News Feed", desc: "Curated ZNews feed based on your interests. Swipe through stories, save to read later, and share with one tap." },
  { icon: "🗺️", title: "ZMaps & Local Search", desc: "Find nearby businesses, restaurants, jobs, and services using GPS-enabled ZMaps with real-time OSM data." },
  { icon: "📄", title: "ZDocs & ZSheets", desc: "View, edit, and collaborate on documents and spreadsheets from your phone with full real-time sync." },
  { icon: "💼", title: "Job Alerts", desc: "Get push notifications for new job listings matching your saved preferences — domain, location, and salary range." },
  { icon: "🌐", title: "Offline Mode", desc: "Read saved articles, access bookmarks, and view cached search results without an internet connection." },
  { icon: "🔔", title: "Smart Notifications", desc: "Trend alerts, news breaking stories, job matches, and Golu AI reminders — all intelligently timed and grouped." },
];

const PWA_STEPS = [
  { step: "01", title: "Open in Browser", desc: "Visit zoogel.app in Chrome (Android) or Safari (iOS). No app store needed." },
  { step: "02", title: "Add to Home Screen", desc: "Tap the browser menu and select 'Add to Home Screen' or 'Install App'." },
  { step: "03", title: "Launch Like an App", desc: "Tap the Zoogel icon on your home screen — it opens full-screen, just like a native app." },
  { step: "04", title: "Sign In & Sync", desc: "Sign in to sync your searches, bookmarks, news preferences, and AI history across all devices." },
];

const SCREENSHOTS = [
  { label: "Home & Search", emoji: "🏠", desc: "Clean home screen with search bar, trending topics, and quick access to all Zoogel apps." },
  { label: "AI Chat", emoji: "🤖", desc: "Full-screen Golu AI chat with voice input, message history, and contextual suggestions." },
  { label: "News Feed", emoji: "📰", desc: "Swipeable news cards with category tabs, save button, and share sheet integration." },
  { label: "Business Profile", emoji: "🏢", desc: "Rich business profiles with maps, contact details, ratings, and competitor suggestions." },
];

const COMING_FEATURES = [
  "Biometric login (Face ID / Fingerprint)",
  "AR overlay for ZMaps — point and discover",
  "ZCamera — visual search by photo",
  "Offline AI via on-device model",
  "Apple Watch & Wear OS companion",
  "Home screen widgets for news and trends",
];

export default function MobileAppPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-r from-[#202124] to-[#1a1a2e] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-xs px-3 py-1 rounded-full mb-4">
                📱 Mobile App + PWA — Coming Soon
              </div>
              <h1 className="text-4xl font-black text-white mb-4">
                Zoogel in Your Pocket
              </h1>
              <p className="text-gray-300 text-base mb-8 leading-relaxed">
                The full power of Zoogel — search, AI, news, maps, docs, and jobs — in a native-quality mobile experience for iOS and Android.
              </p>
              <div className="space-y-3 mb-6">
                <button className="flex items-center gap-3 w-full bg-black border border-white/20 text-white rounded-2xl px-5 py-3.5 hover:bg-white/10 transition-colors">
                  <span className="text-2xl"></span>
                  <div className="text-left">
                    <p className="text-[10px] text-gray-400">Download on the</p>
                    <p className="text-sm font-bold">App Store — Coming Soon</p>
                  </div>
                </button>
                <button className="flex items-center gap-3 w-full bg-black border border-white/20 text-white rounded-2xl px-5 py-3.5 hover:bg-white/10 transition-colors">
                  <span className="text-2xl">▶</span>
                  <div className="text-left">
                    <p className="text-[10px] text-gray-400">Get it on</p>
                    <p className="text-sm font-bold">Google Play — Coming Soon</p>
                  </div>
                </button>
              </div>
              <p className="text-gray-400 text-xs">
                Available now as a <Link href="#pwa" className="text-[#1a73e8] hover:underline">Progressive Web App (PWA)</Link> — install directly from your browser, no app store needed.
              </p>
            </div>
            {/* Phone mockup */}
            <div className="flex justify-center">
              <div className="w-56 h-96 bg-[#1a1a2e] border-2 border-white/20 rounded-[2.5rem] shadow-2xl flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute top-4 w-20 h-1.5 bg-white/20 rounded-full" />
                <div className="text-center px-6">
                  <div className="text-5xl mb-4">🌐</div>
                  <p className="text-white font-black text-xl mb-1">ZOOGEL</p>
                  <p className="text-gray-400 text-xs mb-6">Internet Intelligence</p>
                  <div className="bg-white/10 rounded-xl px-4 py-2 text-xs text-gray-300 border border-white/10">
                    🔍 Search anything...
                  </div>
                </div>
                <div className="absolute bottom-6 flex gap-4">
                  {["🔍","🤖","📰","🗺️","💼"].map(e => (
                    <div key={e} className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-sm">{e}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-[#e8eaed] py-5">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: "Beta Signups", value: "28K+", color: "#1a73e8" },
            { label: "PWA Users", value: "14K+", color: "#34a853" },
            { label: "App Size", value: "<12MB", color: "#f29900" },
            { label: "Offline Support", value: "✓", color: "#ea4335" },
          ].map(s => (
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
          <h2 className="text-xl font-bold text-[#202124] mb-2">Everything You Need on Mobile</h2>
          <p className="text-sm text-[#5f6368] mb-6">8 core features optimised for touch, speed, and mobile data efficiency.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {APP_FEATURES.map(f => (
              <div key={f.title} className="bg-white rounded-2xl border border-[#e8eaed] p-5 hover:shadow-md transition-all">
                <div className="text-2xl mb-3">{f.icon}</div>
                <p className="text-sm font-bold text-[#202124] mb-1.5">{f.title}</p>
                <p className="text-xs text-[#5f6368] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* App Screens */}
        <section className="bg-white rounded-2xl border border-[#e8eaed] p-6">
          <h2 className="text-xl font-bold text-[#202124] mb-5">App Screens</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {SCREENSHOTS.map(s => (
              <div key={s.label} className="text-center">
                <div className="w-full aspect-[9/16] bg-[#1a1a2e] rounded-2xl flex flex-col items-center justify-center border-2 border-[#e8eaed] mb-3">
                  <div className="text-4xl mb-2">{s.emoji}</div>
                  <div className="w-24 h-1.5 bg-white/20 rounded mb-1.5" />
                  <div className="w-16 h-1.5 bg-white/10 rounded" />
                </div>
                <p className="text-xs font-bold text-[#202124]">{s.label}</p>
                <p className="text-[10px] text-[#9aa0a6] mt-0.5 leading-snug px-1">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PWA Install */}
        <section id="pwa" className="bg-gradient-to-r from-[#34a853] to-[#0d652d] rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <h2 className="text-xl font-black mb-2">Install Now as a PWA</h2>
            <p className="text-green-100 text-sm max-w-xl mx-auto">
              Don&apos;t wait for the app store. Install Zoogel as a Progressive Web App today — works offline, loads instantly, feels native.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {PWA_STEPS.map(h => (
              <div key={h.step} className="text-center">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-sm font-black mx-auto mb-3">{h.step}</div>
                <p className="text-sm font-bold mb-1">{h.title}</p>
                <p className="text-xs text-green-100 leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/" className="inline-block px-8 py-3 bg-white text-[#34a853] font-bold rounded-full hover:bg-green-50 transition-colors">
              Open Zoogel in Browser →
            </Link>
          </div>
        </section>

        {/* Coming Soon */}
        <section className="bg-white rounded-2xl border border-[#e8eaed] p-6">
          <h2 className="text-lg font-bold text-[#202124] mb-2">Coming in Native App v1.0</h2>
          <p className="text-sm text-[#5f6368] mb-4">Features exclusive to the native iOS and Android apps — arriving Q3 2026.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {COMING_FEATURES.map(f => (
              <div key={f} className="flex items-center gap-2 p-3 bg-[#f8f9fa] rounded-xl text-sm text-[#5f6368]">
                <span className="text-[#fbbc04]">⭐</span> {f}
              </div>
            ))}
          </div>
        </section>

        {/* Beta signup */}
        <section className="bg-[#1a73e8] rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-black mb-2">Be First to Get the App</h2>
          <p className="text-blue-100 text-sm mb-6 max-w-xl mx-auto">
            Sign up for early access. Beta testers get 6 months of Zoogel Pro free and direct access to the product team.
          </p>
          <Link href="/signin" className="inline-block px-8 py-3 bg-white text-[#1a73e8] font-bold rounded-full hover:bg-blue-50 transition-colors">
            Join the Beta Waitlist →
          </Link>
        </section>
      </div>

      <Footer />
    </div>
  );
}
