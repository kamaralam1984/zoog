"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Sun, Moon, Grid3X3, ChevronDown, LogOut, LogIn, User } from "lucide-react";
import { PRODUCTS } from "@/lib/utils";
import { useProductAuth } from "@/hooks/useProductAuth";

const NAV_TABS = [
  { name: "ZSearch", href: "/zsearch", icon: "🔍" },
  { name: "ZMail",   href: "/zmail",   icon: "✉️" },
  { name: "ZMaps",   href: "/zmaps",   icon: "📍" },
  { name: "ZDrive",  href: "/zdrive",  icon: "☁️" },
  { name: "ZTube",   href: "/ztube",   icon: "▶️" },
  { name: "ZNews",   href: "/znews",   icon: "📰" },
];

// Derive product name from path for display
const PRODUCT_NAMES: Record<string, string> = {
  zsearch: "ZSearch", zmail: "ZMail", zmaps: "ZMaps", zdrive: "ZDrive",
  zdocs: "ZDocs", zsheets: "ZSheets", zslides: "ZSlides", ztube: "ZTube",
  znews: "ZNews", zbusiness: "ZBusiness", zsoftware: "ZSoftware",
  zstartups: "ZStartups", zcreators: "ZCreators", zjobs: "ZJobs",
  zmarket: "ZMarket", zresearch: "ZResearch", zknowledge: "ZKnowledge",
  zdeveloper: "ZDeveloper", zads: "ZAds",
};

export default function Navbar({ activeTab = "" }: { activeTab?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [darkMode, setDarkMode] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Auto-detect current product from URL path segment
  const productId = pathname.split("/")[1] || "home";
  const productName = PRODUCT_NAMES[productId] || "Zoogel";

  const { mounted, isLoggedIn, user, hasGlobalAuth, productLoggedOut, logoutFromProduct, loginToProduct, logoutGlobal } = useProductAuth(productId);

  const initials = user?.name?.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2) || "U";

  const handleGlobalLogout = async () => {
    await logoutGlobal();
    setUserMenuOpen(false);
    router.push("/");
  };

  return (
    <header className="w-full bg-white border-b border-[#e8eaed] sticky top-0 z-50">
      {/* Per-product logged-out banner */}
      {mounted && hasGlobalAuth && productLoggedOut && (
        <div className="w-full bg-[#fef7e0] border-b border-[#fbbc04]/30 px-4 py-1.5 flex items-center justify-between">
          <p className="text-xs text-[#5f6368]">
            You signed out of <strong>{productName}</strong> — your other Zoogel products remain active.
          </p>
          <button onClick={loginToProduct}
            className="flex items-center gap-1 text-xs font-medium text-[#1a73e8] hover:underline ml-4">
            <LogIn size={12} /> Sign back in to {productName}
          </button>
        </div>
      )}

      <nav className="max-w-[1400px] mx-auto px-4 h-14 flex items-center gap-0">
        {/* Logo */}
        <Link href="/" className="flex items-center mr-6 shrink-0">
          <Image src="/zoogel-logo.png" alt="Zoogel" width={36} height={36} className="object-contain" priority />
        </Link>

        {/* Nav tabs */}
        <div className="flex items-center flex-1 overflow-x-auto">
          {NAV_TABS.map((tab) => (
            <Link key={tab.name} href={tab.href}
              className={`flex items-center gap-1.5 px-4 h-14 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.name || pathname.startsWith(tab.href)
                  ? "border-[#1a73e8] text-[#1a73e8]"
                  : "border-transparent text-[#5f6368] hover:text-[#202124] hover:bg-[#f8f9fa]"
              }`}>
              <span className="text-base">{tab.icon}</span>{tab.name}
            </Link>
          ))}

          {/* More dropdown */}
          <div className="relative">
            <button onClick={() => setMoreOpen(!moreOpen)}
              className="flex items-center gap-1 px-4 h-14 text-sm font-medium text-[#5f6368] hover:text-[#202124] hover:bg-[#f8f9fa] border-b-2 border-transparent transition-colors">
              More <ChevronDown size={14} />
            </button>
            {moreOpen && (
              <div className="absolute top-14 left-0 w-56 bg-white rounded-xl shadow-2xl border border-[#e8eaed] py-2 z-50">
                {PRODUCTS.slice(6).map((p) => (
                  <Link key={p.id} href={p.href} onClick={() => setMoreOpen(false)}
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#f8f9fa] text-sm text-[#202124]">
                    <span className="text-xl">{p.icon}</span>
                    <div>
                      <p className="font-medium">{p.name}</p>
                      <p className="text-xs text-[#9aa0a6]">{p.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1 ml-4 shrink-0">
          <button onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-[#f1f3f4] text-[#5f6368] transition-colors" aria-label="Toggle theme">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link href="/products" className="p-2 rounded-full hover:bg-[#f1f3f4] text-[#5f6368] transition-colors" aria-label="All products">
            <Grid3X3 size={18} />
          </Link>

          {/* Auth area */}
          {mounted && isLoggedIn && user ? (
            <div className="relative ml-1">
              <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-full hover:bg-[#f1f3f4] transition-colors">
                <div className="w-8 h-8 rounded-full bg-[#1a73e8] flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {user.avatar
                    ? <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
                    : initials}
                </div>
                <span className="text-xs font-medium text-[#202124] max-w-[80px] truncate hidden sm:block">
                  {user.name?.split(" ")[0] || user.email.split("@")[0]}
                </span>
                <ChevronDown size={12} className="text-[#9aa0a6]" />
              </button>

              {userMenuOpen && (
                <div className="absolute top-11 right-0 w-64 bg-white rounded-xl shadow-2xl border border-[#e8eaed] py-2 z-50">
                  {/* User info */}
                  <div className="px-4 py-3 border-b border-[#e8eaed]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#1a73e8] flex items-center justify-center text-white text-sm font-bold">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#202124] truncate">{user.name}</p>
                        <p className="text-xs text-[#9aa0a6] truncate">{user.email}</p>
                      </div>
                    </div>
                  </div>

                  {/* Menu items */}
                  <Link href="/dashboard" onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#202124] hover:bg-[#f8f9fa]">
                    <span className="text-base">📊</span> Dashboard
                  </Link>
                  <Link href="/profile" onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#202124] hover:bg-[#f8f9fa]">
                    <User size={15} /> My Profile
                  </Link>

                  <div className="border-t border-[#e8eaed] my-1" />

                  {/* Sign out of THIS product only */}
                  <button onClick={() => { logoutFromProduct(); setUserMenuOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-[#fbbc04] hover:bg-[#fef7e0] text-left">
                    <LogOut size={15} />
                    Sign out of {productName} only
                  </button>

                  {/* Sign out of everything */}
                  <button onClick={handleGlobalLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-[#ea4335] hover:bg-[#fce8e6] text-left">
                    <LogOut size={15} />
                    Sign out of all Zoogel
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/signin" onClick={() => setUserMenuOpen(false)} className="ml-1">
              {mounted && hasGlobalAuth && productLoggedOut ? (
                // Globally logged in but logged out of this product
                <button onClick={e => { e.preventDefault(); loginToProduct(); }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1a73e8] text-white text-xs font-medium rounded-full hover:bg-[#1557b0] transition-colors">
                  <LogIn size={13} /> Sign in to {productName}
                </button>
              ) : (
                // Not logged in at all
                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#e8eaed] hover:border-[#1a73e8] transition-colors">
                  <Image src="/zoogel-logo.png" alt="Sign in" width={32} height={32} className="object-cover w-full h-full" />
                </div>
              )}
            </Link>
          )}
        </div>
      </nav>

      {/* Click-outside to close menus */}
      {(moreOpen || userMenuOpen) && (
        <div className="fixed inset-0 z-40" onClick={() => { setMoreOpen(false); setUserMenuOpen(false); }} />
      )}
    </header>
  );
}
