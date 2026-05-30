"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, User, AlertCircle } from "lucide-react";
import ZoogelLogo from "@/components/home/ZoogelLogo";
import { useAuth } from "@/hooks/useAuth";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function SignInPage() {
  const router = useRouter();
  const { login, register } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (isSignUp) {
        await register(email, password, name);
      } else {
        await login(email, password);
      }
      router.push("/");
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = () => {
    window.location.href = `${API}/auth/google`;
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/"><ZoogelLogo size="md" /></Link>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-[#dadce0] p-8">
          <h2 className="text-2xl font-semibold text-[#202124] text-center mb-2">
            {isSignUp ? "Create your account" : "Sign in to Zoogel"}
          </h2>
          <p className="text-sm text-[#5f6368] text-center mb-8">
            {isSignUp ? "Start your discovery journey" : "Access all Zoogel products"}
          </p>

          {/* Google OAuth */}
          <button onClick={handleGoogle} type="button"
            className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-[#dadce0] rounded-xl text-sm font-medium text-[#202124] hover:bg-[#f8f9fa] transition-colors mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>

          <div className="relative flex items-center justify-center my-6">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[#dadce0]" /></div>
            <span className="relative bg-white px-4 text-sm text-[#9aa0a6]">or</span>
          </div>

          {/* Error */}
          {error && (
            <div className="flex items-center gap-2 bg-[#fce8e6] border border-[#ea4335]/30 rounded-xl px-4 py-3 mb-4">
              <AlertCircle size={15} className="text-[#ea4335] shrink-0" />
              <p className="text-sm text-[#ea4335]">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div className="relative">
                <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9aa0a6]" />
                <input type="text" value={name} onChange={e => setName(e.target.value)} required={isSignUp}
                  placeholder="Full name"
                  className="w-full pl-10 pr-4 py-3 border border-[#dadce0] rounded-xl text-sm text-[#202124] placeholder-[#9aa0a6] outline-none focus:border-[#1a73e8] transition-colors" />
              </div>
            )}
            <div className="relative">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9aa0a6]" />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                placeholder="Email address"
                className="w-full pl-10 pr-4 py-3 border border-[#dadce0] rounded-xl text-sm text-[#202124] placeholder-[#9aa0a6] outline-none focus:border-[#1a73e8] transition-colors" />
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9aa0a6]" />
              <input type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} required
                minLength={6} placeholder="Password"
                className="w-full pl-10 pr-12 py-3 border border-[#dadce0] rounded-xl text-sm text-[#202124] placeholder-[#9aa0a6] outline-none focus:border-[#1a73e8] transition-colors" />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9aa0a6] hover:text-[#5f6368]">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {!isSignUp && (
              <div className="text-right">
                <Link href="/forgot-password" className="text-sm text-[#1a73e8] hover:underline">Forgot password?</Link>
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-3 bg-[#1a73e8] text-white font-semibold rounded-xl hover:bg-[#1557b0] transition-colors disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? "Please wait…" : isSignUp ? "Create Account" : "Sign In"}
            </button>
          </form>

          <p className="text-center text-sm text-[#5f6368] mt-6">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button onClick={() => { setIsSignUp(!isSignUp); setError(null); }}
              className="text-[#1a73e8] font-medium hover:underline">
              {isSignUp ? "Sign in" : "Sign up"}
            </button>
          </p>
        </div>

        <p className="text-center text-xs text-[#9aa0a6] mt-6">
          By continuing, you agree to Zoogel&apos;s{" "}
          <Link href="/terms" className="text-[#1a73e8]">Terms</Link> and{" "}
          <Link href="/privacy" className="text-[#1a73e8]">Privacy Policy</Link>
        </p>
      </div>
    </div>
  );
}
