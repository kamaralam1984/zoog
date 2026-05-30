"use client";
import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function CallbackHandler() {
  const router = useRouter();
  const params = useSearchParams();

  useEffect(() => {
    const token = params.get("token");
    const refresh = params.get("refresh");
    const userStr = params.get("user");
    if (token && userStr) {
      localStorage.setItem("zoogel_access_token", token);
      if (refresh) localStorage.setItem("zoogel_refresh_token", refresh);
      localStorage.setItem("zoogel_user", decodeURIComponent(userStr));
      router.replace("/dashboard");
    } else {
      router.replace("/signin?error=oauth_failed");
    }
  }, []);

  return null;
}

const Spinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa]">
    <div className="text-center">
      <div className="w-8 h-8 border-2 border-[#1a73e8] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
      <p className="text-sm text-[#9aa0a6]">Signing you in…</p>
    </div>
  </div>
);

export default function OAuthCallbackPage() {
  return (
    <Suspense fallback={<Spinner />}>
      <Spinner />
      <CallbackHandler />
    </Suspense>
  );
}
