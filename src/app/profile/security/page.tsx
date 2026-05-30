"use client";
import { useState } from "react";
import Link from "next/link";
import { Shield, Smartphone, Key, AlertTriangle } from "lucide-react";

export default function SecurityPage() {
  const [twoFAStep, setTwoFAStep] = useState<"idle" | "setup" | "verify" | "done">("idle");
  const [code, setCode] = useState("");

  // Mock TOTP secret for UI — in production this comes from POST /auth/2fa/setup
  const mockSecret = "JBSWY3DPEHPK3PXP";
  const mockQR = `https://chart.googleapis.com/chart?chs=200x200&chld=M|0&cht=qr&chl=otpauth://totp/Zoogel:user@example.com?secret=${mockSecret}&issuer=Zoogel`;

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <div className="bg-white border-b border-[#e8eaed] sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-6 py-3 flex items-center gap-3">
          <Link href="/profile" className="text-[#5f6368] hover:text-[#202124] text-sm">← Profile</Link>
          <span className="text-[#e8eaed]">|</span>
          <h1 className="text-sm font-semibold text-[#202124]">Security Settings</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-6 space-y-4">
        {/* 2FA card */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-5">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg bg-[#e8f0fe] flex items-center justify-center shrink-0">
              <Smartphone size={18} className="text-[#1a73e8]" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#202124]">Two-Factor Authentication (TOTP)</h2>
              <p className="text-xs text-[#9aa0a6]">Use an authenticator app like Google Authenticator or Authy</p>
            </div>
          </div>

          {twoFAStep === "idle" && (
            <button onClick={() => setTwoFAStep("setup")}
              className="px-4 py-2 bg-[#1a73e8] text-white text-xs font-medium rounded-lg hover:bg-[#1557b0] transition-colors">
              Enable 2FA
            </button>
          )}

          {twoFAStep === "setup" && (
            <div className="space-y-4">
              <div className="bg-[#f8f9fa] rounded-lg p-4 flex gap-4 items-start">
                <img src={mockQR} alt="QR Code" width={100} height={100} className="rounded-lg shrink-0 border border-[#e8eaed]" />
                <div>
                  <p className="text-xs font-medium text-[#202124] mb-1">1. Scan with your authenticator app</p>
                  <p className="text-[11px] text-[#9aa0a6] mb-3">Or enter this secret manually:</p>
                  <code className="text-xs bg-white border border-[#e8eaed] px-2 py-1 rounded font-mono tracking-widest">{mockSecret}</code>
                </div>
              </div>
              <p className="text-xs font-medium text-[#202124]">2. Enter the 6-digit code from your app</p>
              <div className="flex gap-2">
                <input value={code} onChange={e => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  placeholder="000000" maxLength={6}
                  className="border border-[#e8eaed] rounded-lg px-3 py-2 text-sm font-mono tracking-widest w-32 outline-none focus:border-[#1a73e8]" />
                <button onClick={() => code.length === 6 && setTwoFAStep("done")}
                  disabled={code.length !== 6}
                  className="px-4 py-2 bg-[#1a73e8] text-white text-xs font-medium rounded-lg hover:bg-[#1557b0] disabled:opacity-40 transition-colors">
                  Verify
                </button>
                <button onClick={() => setTwoFAStep("idle")} className="px-4 py-2 text-xs text-[#5f6368] border border-[#e8eaed] rounded-lg hover:bg-[#f8f9fa]">
                  Cancel
                </button>
              </div>
              <div className="flex items-start gap-2 bg-[#fef7e0] rounded-lg p-3">
                <AlertTriangle size={13} className="text-[#f29900] shrink-0 mt-0.5" />
                <p className="text-[11px] text-[#5f6368]">Backend TOTP endpoint (<code>/auth/2fa/setup</code>) requires <code>otplib</code> package in the NestJS backend — add it to complete activation.</p>
              </div>
            </div>
          )}

          {twoFAStep === "done" && (
            <div className="flex items-center gap-2 text-[#34a853] text-sm">
              <Shield size={16} />
              <span className="font-medium">2FA enabled successfully</span>
              <button onClick={() => setTwoFAStep("idle")} className="ml-auto text-xs text-[#ea4335] hover:underline">Disable</button>
            </div>
          )}
        </div>

        {/* Passkeys */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-5">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-9 h-9 rounded-lg bg-[#e6f4ea] flex items-center justify-center shrink-0">
              <Key size={18} className="text-[#34a853]" />
            </div>
            <div className="flex-1">
              <h2 className="text-sm font-semibold text-[#202124]">Passkeys</h2>
              <p className="text-xs text-[#9aa0a6]">Sign in with biometrics or device PIN — no password needed</p>
            </div>
            <span className="text-[10px] bg-[#fef7e0] border border-[#fbbc04]/30 text-[#f29900] px-2 py-0.5 rounded-full font-medium">Coming soon</span>
          </div>
          <p className="text-[11px] text-[#9aa0a6]">WebAuthn/FIDO2 passkey support will be added with the WebAuthn NestJS package.</p>
        </div>

        {/* Active sessions */}
        <div className="bg-white rounded-xl border border-[#e8eaed] p-5">
          <h2 className="text-sm font-semibold text-[#202124] mb-3">Active Sessions</h2>
          <div className="space-y-2">
            {[
              { device: "This browser", location: "Current session", time: "Now", current: true },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-[#f1f3f4] last:border-0">
                <div>
                  <p className="text-xs font-medium text-[#202124]">{s.device}</p>
                  <p className="text-[11px] text-[#9aa0a6]">{s.location} · {s.time}</p>
                </div>
                {s.current
                  ? <span className="text-[10px] font-medium text-[#34a853] bg-[#e6f4ea] px-2 py-0.5 rounded-full">Current</span>
                  : <button className="text-xs text-[#ea4335] hover:underline">Revoke</button>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
