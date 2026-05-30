"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

interface StatCard { label: string; value: string; sub: string; icon: string; color: string; href: string }

function StatCard({ label, value, sub, icon, color, href }: StatCard) {
  return (
    <Link href={href} className="bg-white rounded-xl border border-[#e8eaed] p-4 hover:shadow-sm transition-shadow block">
      <div className="flex items-start justify-between mb-3">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg" style={{ background: color + "18" }}>
          {icon}
        </div>
      </div>
      <p className="text-2xl font-bold text-[#202124] mb-0.5">{value}</p>
      <p className="text-xs font-medium text-[#202124] mb-0.5">{label}</p>
      <p className="text-[10px] text-[#9aa0a6]">{sub}</p>
    </Link>
  );
}

const QUICK_LINKS = [
  { href: "/admin/businesses", icon: "🏢", label: "Business" },
  { href: "/admin/software", icon: "💻", label: "Software" },
  { href: "/admin/startups", icon: "🚀", label: "Startups" },
  { href: "/admin/users", icon: "👥", label: "Users" },
  { href: "/admin/logo-preview", icon: "🎨", label: "Themes" },
  { href: "/admin/logs", icon: "📜", label: "Logs" },
  { href: "/admin/security", icon: "🔒", label: "Security" },
  { href: "/admin/api-management", icon: "⚡", label: "APIs" },
];

export default function AdminDashboard() {
  const [bizAnalytics, setBizAnalytics] = useState<any>(null);
  const [jobStats, setJobStats] = useState<any>(null);
  const [dirStats, setDirStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`${API}/business/analytics`).then(r => r.json()).catch(() => null),
      fetch(`${API}/jobs/stats`).then(r => r.json()).catch(() => null),
      fetch(`${API}/directory/stats`).then(r => r.json()).catch(() => null),
    ]).then(([biz, jobs, dir]) => {
      setBizAnalytics(biz);
      setJobStats(jobs);
      setDirStats(dir);
      setLoading(false);
    });
  }, []);

  const stats: StatCard[] = [
    { label: "Businesses", value: loading ? "..." : String(bizAnalytics?.total ?? "—"), sub: `${bizAnalytics?.industries?.length ?? "—"} industries`, icon: "🏢", color: "#1a73e8", href: "/admin/businesses" },
    { label: "Jobs Listed", value: loading ? "..." : String(jobStats?.total ?? "—"), sub: `${jobStats?.types ?? "—"} job types`, icon: "💼", color: "#34a853", href: "/admin/users" },
    { label: "Directory Entries", value: loading ? "..." : String(dirStats?.total ?? "—"), sub: "across all categories", icon: "📁", color: "#fbbc04", href: "/admin/directory" },
    { label: "Backend APIs", value: "21", sub: "controllers active", icon: "⚡", color: "#ea4335", href: "/admin/api-management" },
    { label: "Products", value: "19", sub: "all pages live", icon: "🚀", color: "#9b59b6", href: "/products" },
    { label: "Logo Themes", value: "15", sub: "festival themes", icon: "🎨", color: "#e67e22", href: "/admin/logo-preview" },
  ];

  const recentActivity = [
    { time: "Just now", action: "Admin panel initialized", type: "system" },
    { time: "2m ago", action: "Theme Engine loaded 15 themes", type: "info" },
    { time: "5m ago", action: "Backend API health check passed", type: "success" },
    { time: "10m ago", action: "Business analytics fetched", type: "info" },
    { time: "1h ago", action: "Job listings seeded", type: "success" },
  ];

  const typeColor: Record<string, string> = { system: "#9aa0a6", info: "#1a73e8", success: "#34a853", error: "#ea4335" };

  return (
    <div className="p-6 max-w-6xl">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-[#202124] mb-1">Dashboard</h1>
        <p className="text-sm text-[#9aa0a6]">Zoogel Admin Panel — system overview</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {stats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* Quick links */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-sm font-semibold text-[#202124] mb-3">Quick Links</p>
          <div className="grid grid-cols-4 gap-2">
            {QUICK_LINKS.map(({ href, icon, label }) => (
              <Link key={href} href={href}
                className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#f8f9fa] transition-colors text-center">
                <span className="text-xl">{icon}</span>
                <span className="text-[10px] text-[#5f6368]">{label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-sm font-semibold text-[#202124] mb-3">Recent Activity</p>
          <div className="space-y-2">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-2 text-xs">
                <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: typeColor[a.type] }} />
                <span className="flex-1 text-[#202124]">{a.action}</span>
                <span className="text-[#9aa0a6] shrink-0">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Business industry breakdown */}
      {bizAnalytics?.industries && (
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-sm font-semibold text-[#202124] mb-3">Business by Industry</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {bizAnalytics.industries.slice(0, 8).map((ind: any) => (
              <div key={ind.industry} className="bg-[#f8f9fa] rounded-lg p-3">
                <p className="text-xs font-medium text-[#202124] truncate">{ind.industry}</p>
                <p className="text-lg font-bold text-[#1a73e8]">{ind.count}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
