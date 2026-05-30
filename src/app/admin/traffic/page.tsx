"use client";
import { PRODUCTS } from "@/lib/utils";

const MOCK_PAGES = [
  { path: "/", views: 8420, unique: 5100, bounce: "38%", avg: "2m 14s" },
  { path: "/zsearch", views: 6830, unique: 4200, bounce: "22%", avg: "3m 45s" },
  { path: "/znews", views: 4210, unique: 2900, bounce: "41%", avg: "1m 58s" },
  { path: "/zbusiness", views: 2840, unique: 1800, bounce: "44%", avg: "2m 10s" },
  { path: "/ztube", views: 2310, unique: 1500, bounce: "29%", avg: "5m 02s" },
  { path: "/zstartups", views: 1980, unique: 1200, bounce: "35%", avg: "2m 44s" },
  { path: "/zsoftware", views: 1750, unique: 1100, bounce: "38%", avg: "2m 20s" },
  { path: "/zjobs", views: 1540, unique: 980, bounce: "30%", avg: "3m 15s" },
  { path: "/zmaps", views: 1320, unique: 860, bounce: "27%", avg: "4m 10s" },
  { path: "/zdrive", views: 1100, unique: 720, bounce: "45%", avg: "1m 50s" },
];

const WEEKLY = [42, 58, 61, 79, 94, 88, 103];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MAX_W = Math.max(...WEEKLY);

export default function TrafficAdmin() {
  const totalViews = MOCK_PAGES.reduce((a, b) => a + b.views, 0);
  const totalUnique = MOCK_PAGES.reduce((a, b) => a + b.unique, 0);

  return (
    <div className="p-6 max-w-5xl">
      <div className="mb-5">
        <h1 className="text-lg font-bold text-[#202124]">Traffic Analytics</h1>
        <p className="text-xs text-[#9aa0a6]">Simulated data — wire to real analytics backend when available</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {[
          { label: "Total Page Views", value: totalViews.toLocaleString(), icon: "👁" },
          { label: "Unique Visitors", value: totalUnique.toLocaleString(), icon: "👥" },
          { label: "Avg Session", value: "2m 41s", icon: "⏱" },
          { label: "Bounce Rate", value: "35%", icon: "↩" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-[#e8eaed] p-3">
            <div className="text-xl mb-1">{s.icon}</div>
            <p className="text-xl font-bold text-[#202124]">{s.value}</p>
            <p className="text-[10px] text-[#9aa0a6]">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Weekly chart */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-sm font-semibold text-[#202124] mb-4">Weekly Visitors (K)</p>
          <div className="flex items-end gap-2 h-32">
            {WEEKLY.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] text-[#9aa0a6]">{v}k</span>
                <div className="w-full rounded-t-md bg-[#1a73e8]" style={{ height: `${(v / MAX_W) * 100}%`, minHeight: "4px" }} />
                <span className="text-[9px] text-[#9aa0a6]">{DAYS[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Product usage */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-4">
          <p className="text-sm font-semibold text-[#202124] mb-3">Product Usage</p>
          <div className="space-y-1.5 overflow-y-auto max-h-36">
            {PRODUCTS.slice(0, 8).map((p, i) => {
              const pct = Math.round(100 - i * 10);
              return (
                <div key={p.id} className="flex items-center gap-2">
                  <span className="text-sm">{p.icon}</span>
                  <span className="text-xs text-[#5f6368] w-20">{p.name}</span>
                  <div className="flex-1 bg-[#f8f9fa] rounded-full h-2">
                    <div className="h-full rounded-full bg-[#34a853]" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-[10px] text-[#9aa0a6]">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top pages table */}
      <div className="bg-white rounded-xl border border-[#e8eaed] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#e8eaed] bg-[#f8f9fa]">
          <p className="text-xs font-semibold text-[#5f6368]">Top Pages</p>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-[#f1f3f4]">
              {["Page", "Views", "Unique", "Bounce", "Avg Time"].map(h => (
                <th key={h} className="px-4 py-2 text-left text-[#9aa0a6] font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MOCK_PAGES.map(p => (
              <tr key={p.path} className="border-b border-[#f1f3f4] hover:bg-[#f8f9fa]">
                <td className="px-4 py-2 font-medium text-[#202124]">{p.path}</td>
                <td className="px-4 py-2 text-[#202124]">{p.views.toLocaleString()}</td>
                <td className="px-4 py-2 text-[#5f6368]">{p.unique.toLocaleString()}</td>
                <td className="px-4 py-2 text-[#9aa0a6]">{p.bounce}</td>
                <td className="px-4 py-2 text-[#9aa0a6]">{p.avg}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
