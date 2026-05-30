"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const NAV = [
  { section: "Overview", items: [{ href: "/admin", label: "Dashboard", icon: "📊" }] },
  {
    section: "Data",
    items: [
      { href: "/admin/users", label: "Users", icon: "👥" },
      { href: "/admin/businesses", label: "Business", icon: "🏢" },
      { href: "/admin/software", label: "Software", icon: "💻" },
      { href: "/admin/startups", label: "Startups", icon: "🚀" },
      { href: "/admin/creators", label: "Creators", icon: "🎨" },
      { href: "/admin/directory", label: "Directory", icon: "📁" },
      { href: "/admin/knowledge-graph", label: "Knowledge Graph", icon: "🧠" },
    ],
  },
  {
    section: "Logo Engine",
    items: [
      { href: "/admin/themes", label: "Theme Dashboard", icon: "🎨" },
      { href: "/admin/themes/calendar", label: "Calendar", icon: "📅" },
      { href: "/admin/themes/scheduler", label: "Scheduler", icon: "⏰" },
      { href: "/admin/themes/analytics", label: "Analytics", icon: "📊" },
      { href: "/admin/logo-preview", label: "Legacy Themes", icon: "🔮" },
    ],
  },
  {
    section: "Analytics",
    items: [
      { href: "/admin/search-analytics", label: "Search Analytics", icon: "🔍" },
      { href: "/admin/traffic", label: "Traffic", icon: "📈" },
      { href: "/admin/reports", label: "Reports", icon: "📋" },
    ],
  },
  {
    section: "System",
    items: [
      { href: "/admin/logs", label: "Logs", icon: "📜" },
      { href: "/admin/api-management", label: "API Management", icon: "⚡" },
      { href: "/admin/security", label: "Security", icon: "🔒" },
    ],
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <div className="flex h-screen bg-[#f8f9fa] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-52 shrink-0 bg-white border-r border-[#e8eaed] flex flex-col overflow-y-auto">
        <div className="px-4 py-3 border-b border-[#e8eaed]">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/zoogel-logo.png" alt="Zoogel" width={28} height={28} className="object-contain" />
            <span className="text-[10px] font-bold text-[#9aa0a6] uppercase tracking-wider">Admin</span>
          </Link>
        </div>
        <nav className="flex-1 py-2">
          {NAV.map(({ section, items }) => (
            <div key={section} className="mb-1">
              <p className="px-4 py-1 text-[9px] font-bold text-[#9aa0a6] uppercase tracking-wider">{section}</p>
              {items.map(({ href, label, icon }) => {
                const active = href === "/admin" ? path === "/admin" : path.startsWith(href);
                return (
                  <Link key={href} href={href}
                    className={`flex items-center gap-2 px-4 py-1.5 text-xs font-medium transition-colors ${
                      active ? "bg-[#e8f0fe] text-[#1a73e8]" : "text-[#5f6368] hover:bg-[#f8f9fa] hover:text-[#202124]"
                    }`}>
                    <span className="text-sm">{icon}</span>{label}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="px-4 py-3 border-t border-[#e8eaed]">
          <Link href="/" className="text-[11px] text-[#9aa0a6] hover:text-[#1a73e8]">← Back to Zoogel</Link>
        </div>
      </aside>
      {/* Content */}
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
