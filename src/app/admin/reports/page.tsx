"use client";

const REPORTS = [
  { id: "business-summary", title: "Business Directory Report", desc: "Industry breakdown, top-rated businesses, recent additions", icon: "🏢", color: "#1a73e8", endpoint: "/business/analytics" },
  { id: "job-market", title: "Job Market Report", desc: "Active listings, top domains, location breakdown", icon: "💼", color: "#34a853", endpoint: "/jobs/stats" },
  { id: "directory-stats", title: "Directory Stats Report", desc: "Total entries per category, growth trends", icon: "📁", color: "#fbbc04", endpoint: "/directory/stats" },
  { id: "search-trends", title: "Search Trends Report", desc: "Top queries, category distribution, zero-result searches", icon: "🔍", color: "#ea4335", endpoint: "/search/analytics" },
  { id: "logo-themes", title: "Theme Impressions Report", desc: "Which themes were shown, impression counts", icon: "🎨", color: "#9b59b6", endpoint: null },
  { id: "user-growth", title: "User Growth Report", desc: "Registration trends, active sessions, retention", icon: "👥", color: "#e67e22", endpoint: "/auth/users" },
];

export default function ReportsAdmin() {
  const handleDownload = async (r: typeof REPORTS[0]) => {
    if (!r.endpoint) {
      const analytics = JSON.parse(localStorage.getItem("zoogel_logo_analytics") || "{}");
      const blob = new Blob([JSON.stringify(analytics, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href = url; a.download = `${r.id}.json`; a.click();
      URL.revokeObjectURL(url);
      return;
    }
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}${r.endpoint}`);
      const data = await res.json();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a"); a.href = url; a.download = `${r.id}.json`; a.click();
      URL.revokeObjectURL(url);
    } catch { alert("Backend unreachable — start the NestJS server on port 4000"); }
  };

  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-5">
        <h1 className="text-lg font-bold text-[#202124]">Reports</h1>
        <p className="text-xs text-[#9aa0a6]">Download data exports from live backend endpoints</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {REPORTS.map(r => (
          <div key={r.id} className="bg-white rounded-xl border border-[#e8eaed] p-4 flex gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
              style={{ background: r.color + "18" }}>
              {r.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#202124] mb-0.5">{r.title}</p>
              <p className="text-[11px] text-[#9aa0a6] mb-3">{r.desc}</p>
              <div className="flex gap-2">
                <button onClick={() => handleDownload(r)}
                  className="px-3 py-1 text-xs font-medium rounded-lg border border-[#e8eaed] hover:bg-[#1a73e8] hover:text-white hover:border-[#1a73e8] transition-colors text-[#5f6368]">
                  ↓ JSON
                </button>
                {r.endpoint && (
                  <a href={`http://localhost:4000${r.endpoint}`} target="_blank" rel="noreferrer"
                    className="px-3 py-1 text-xs font-medium rounded-lg text-[#1a73e8] hover:underline flex items-center">
                    Preview API →
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
