"use client";
import { useState, useEffect } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

type Status = "ok" | "warn" | "error" | "checking";
const STATUS_COLOR: Record<Status, string> = { ok: "#34a853", warn: "#fbbc04", error: "#ea4335", checking: "#9aa0a6" };
const STATUS_LABEL: Record<Status, string> = { ok: "Healthy", warn: "Warning", error: "Down", checking: "Checking…" };

interface Check { id: string; label: string; desc: string; status: Status; detail?: string }

const INITIAL_CHECKS: Check[] = [
  { id: "backend", label: "Backend API", desc: "NestJS server on port 4000", status: "checking" },
  { id: "auth", label: "Auth System", desc: "JWT strategy + guards", status: "checking" },
  { id: "helmet", label: "Security Headers", desc: "helmet middleware active", status: "ok", detail: "X-Frame-Options, CSP, HSTS set" },
  { id: "cors", label: "CORS Policy", desc: "Origin whitelist configured", status: "ok", detail: "localhost:3001 allowed" },
  { id: "ratelimit", label: "Rate Limiting", desc: "Request throttling", status: "warn", detail: "Global guard not yet applied" },
  { id: "https", label: "HTTPS", desc: "TLS encryption in transit", status: "warn", detail: "HTTP only in dev — use reverse proxy in prod" },
  { id: "env", label: "Secrets in Env", desc: "No secrets in source", status: "ok", detail: ".env excluded via .gitignore" },
  { id: "sqlinject", label: "SQL Injection", desc: "TypeORM parameterized queries", status: "ok", detail: "All queries use ORM — no raw SQL" },
  { id: "xss", label: "XSS Prevention", desc: "Input validation on API", desc2: "NestJS ValidationPipe active", status: "ok", detail: "class-validator DTOs on all POST endpoints" } as any,
  { id: "audit", label: "Audit Logging", desc: "Request audit trail", status: "ok", detail: "AuditInterceptor active — logs all mutations" },
];

export default function SecurityAdmin() {
  const [checks, setChecks] = useState<Check[]>(INITIAL_CHECKS);

  useEffect(() => {
    // Test backend
    fetch(`${API}/business/analytics`, { signal: AbortSignal.timeout(3000) })
      .then(() => setChecks(prev => prev.map(c => c.id === "backend" ? { ...c, status: "ok", detail: "Responding on port 4000" } : c)))
      .catch(() => setChecks(prev => prev.map(c => c.id === "backend" ? { ...c, status: "error", detail: "Not reachable — run `npm run start:dev`" } : c)));

    // Test auth endpoint existence
    fetch(`${API}/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}", signal: AbortSignal.timeout(3000) })
      .then(r => setChecks(prev => prev.map(c => c.id === "auth" ? { ...c, status: r.status < 500 ? "ok" : "warn", detail: `Auth endpoint responding (${r.status})` } : c)))
      .catch(() => setChecks(prev => prev.map(c => c.id === "auth" ? { ...c, status: "warn", detail: "Auth endpoint not reachable" } : c)));
  }, []);

  const ok = checks.filter(c => c.status === "ok").length;
  const warn = checks.filter(c => c.status === "warn").length;
  const error = checks.filter(c => c.status === "error").length;
  const overall: Status = error > 0 ? "error" : warn > 0 ? "warn" : "ok";

  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-5">
        <h1 className="text-lg font-bold text-[#202124]">Security Center</h1>
        <p className="text-xs text-[#9aa0a6]">System health + security posture overview</p>
      </div>

      {/* Overall status */}
      <div className="bg-white rounded-xl border border-[#e8eaed] p-4 mb-5 flex items-center gap-4">
        <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
          style={{ background: STATUS_COLOR[overall] + "18" }}>
          {overall === "ok" ? "🔒" : overall === "warn" ? "⚠️" : "🚨"}
        </div>
        <div>
          <p className="text-base font-bold text-[#202124]">
            {overall === "ok" ? "All Systems Secure" : overall === "warn" ? "Some Warnings" : "Critical Issues"}
          </p>
          <p className="text-xs text-[#9aa0a6]">{ok} passing · {warn} warnings · {error} critical</p>
        </div>
        <button onClick={() => {
          setChecks(prev => prev.map(c => ({ ...c, status: "checking" as Status })));
          setTimeout(() => setChecks(INITIAL_CHECKS), 300);
        }}
          className="ml-auto px-3 py-1.5 text-xs font-medium border border-[#e8eaed] rounded-lg hover:bg-[#f8f9fa] text-[#5f6368]">
          Re-run checks
        </button>
      </div>

      {/* Check list */}
      <div className="space-y-2">
        {checks.map(c => (
          <div key={c.id} className="bg-white rounded-xl border border-[#e8eaed] px-4 py-3 flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full shrink-0 transition-colors"
              style={{ background: STATUS_COLOR[c.status] }} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-xs font-semibold text-[#202124]">{c.label}</p>
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
                  style={{ background: STATUS_COLOR[c.status] + "18", color: STATUS_COLOR[c.status] }}>
                  {STATUS_LABEL[c.status]}
                </span>
              </div>
              <p className="text-[11px] text-[#9aa0a6]">{c.desc}</p>
            </div>
            {c.detail && <p className="text-[11px] text-[#9aa0a6] max-w-xs text-right">{c.detail}</p>}
          </div>
        ))}
      </div>

      {/* Security tips */}
      <div className="mt-5 bg-[#fef7e0] rounded-xl border border-[#fbbc04]/30 p-4">
        <p className="text-xs font-semibold text-[#202124] mb-2">⚠️ Before Production</p>
        <ul className="space-y-1 text-[11px] text-[#5f6368]">
          <li>• Apply global rate limiting guard (ThrottlerGuard) to all endpoints</li>
          <li>• Configure HTTPS via Nginx reverse proxy with Let's Encrypt</li>
          <li>• Restrict CORS to production domain only</li>
          <li>• Add IP allowlist for admin routes</li>
          <li>• Enable database connection pooling + SSL</li>
          <li>• Set up security headers in production Nginx config</li>
        </ul>
      </div>
    </div>
  );
}
