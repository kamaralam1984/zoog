"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Sun, Moon, Grid3X3, ChevronDown, LogOut } from "lucide-react";
import { useProductAuth } from "@/hooks/useProductAuth";
import { useRouter } from "next/navigation";
import { PRODUCTS } from "@/lib/utils";
import SearchBar from "@/components/home/SearchBar";
import DynamicLogo from "@/components/home/DynamicLogo";

/* ─── Navbar ─── */
function Navbar() {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { mounted, isLoggedIn, user, logoutGlobal } = useProductAuth("home");
  const initials = user?.name?.split(" ").map((w:string) => w[0]).join("").toUpperCase().slice(0, 2) || "U";

  const NAV_TABS = [
    { name: "ZSearch", href: "/zsearch", icon: "🔍" },
    { name: "ZMail",   href: "/zmail",   icon: "✉️" },
    { name: "ZMaps",   href: "/zmaps",   icon: "📍" },
    { name: "ZDrive",  href: "/zdrive",  icon: "☁️" },
    { name: "ZTube",   href: "/ztube",   icon: "▶️" },
    { name: "ZNews",   href: "/znews",   icon: "📰" },
  ];

  const handleLogout = async () => {
    await logoutGlobal();
    setUserMenuOpen(false);
    router.refresh();
  };

  return (
    <header className="w-full bg-white border-b border-[#e8eaed] z-50 flex-shrink-0">
      <nav className="px-4 h-14 flex items-center gap-0">
        <Link href="/" className="flex items-center mr-6 shrink-0">
          <Image src="/zoogel-logo.png" alt="Zoogel" width={36} height={36} className="object-contain" priority />
        </Link>
        <div className="flex items-center flex-1 overflow-x-auto">
          {NAV_TABS.map(tab=>(
            <Link key={tab.name} href={tab.href}
              className="flex items-center gap-1.5 px-3 h-14 text-sm font-medium whitespace-nowrap text-[#5f6368] hover:text-[#202124] hover:bg-[#f8f9fa] transition-colors border-b-2 border-transparent">
              <span>{tab.icon}</span>{tab.name}
            </Link>
          ))}
          <div className="relative">
            <button onClick={()=>setMoreOpen(!moreOpen)}
              className="flex items-center gap-1 px-3 h-14 text-sm font-medium text-[#5f6368] hover:text-[#202124] hover:bg-[#f8f9fa] border-b-2 border-transparent transition-colors">
              More <ChevronDown size={13}/>
            </button>
            {moreOpen&&(
              <div className="absolute top-14 left-0 w-52 bg-white rounded-xl shadow-2xl border border-[#e8eaed] py-2 z-50">
                {PRODUCTS.slice(6).map(p=>(
                  <Link key={p.id} href={p.href} onClick={()=>setMoreOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 hover:bg-[#f8f9fa] text-sm text-[#202124]">
                    <span className="text-lg">{p.icon}</span>
                    <div><p className="font-medium text-xs">{p.name}</p></div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1 ml-2 shrink-0">
          <button onClick={()=>setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-[#f1f3f4] text-[#5f6368]">
            {darkMode?<Sun size={18}/>:<Moon size={18}/>}
          </button>
          <Link href="/products" className="p-2 rounded-full hover:bg-[#f1f3f4] text-[#5f6368]">
            <Grid3X3 size={18}/>
          </Link>

          {/* Auth area */}
          {mounted && isLoggedIn && user ? (
            <div className="relative ml-1">
              <button onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-1.5 pl-1 pr-2 py-1 rounded-full hover:bg-[#f1f3f4] transition-colors">
                <div className="w-8 h-8 rounded-full bg-[#1a73e8] flex items-center justify-center text-white text-xs font-bold">
                  {initials}
                </div>
                <ChevronDown size={11} className="text-[#9aa0a6]" />
              </button>
              {userMenuOpen && (
                <div className="absolute top-11 right-0 w-56 bg-white rounded-xl shadow-2xl border border-[#e8eaed] py-2 z-50">
                  <div className="px-4 py-2.5 border-b border-[#e8eaed]">
                    <p className="text-xs font-semibold text-[#202124] truncate">{user.name}</p>
                    <p className="text-[10px] text-[#9aa0a6] truncate">{user.email}</p>
                  </div>
                  <Link href="/dashboard" onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-[#202124] hover:bg-[#f8f9fa]">
                    📊 Dashboard
                  </Link>
                  <Link href="/profile" onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-[#202124] hover:bg-[#f8f9fa]">
                    👤 My Profile
                  </Link>
                  <div className="border-t border-[#e8eaed] my-1" />
                  <button onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#ea4335] hover:bg-[#fce8e6] text-left">
                    <LogOut size={14} /> Sign out of all Zoogel
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/signin" className="ml-1 w-8 h-8 rounded-full overflow-hidden border-2 border-[#e8eaed] hover:border-[#1a73e8] transition-colors">
              <Image src="/zoogel-logo.png" alt="Sign in" width={32} height={32} className="object-cover w-full h-full" />
            </Link>
          )}
        </div>
      </nav>
      {(moreOpen||userMenuOpen)&&<div className="fixed inset-0 z-40" onClick={()=>{setMoreOpen(false);setUserMenuOpen(false);}}/>}
    </header>
  );
}


const BOTTOM_PRODUCTS = [
  {name:"ZMail",icon:"✉️",href:"/zmail",bg:"#fce8e6"},{name:"ZMaps",icon:"📍",href:"/zmaps",bg:"#e6f4ea"},
  {name:"ZDrive",icon:"☁️",href:"/zdrive",bg:"#fef7e0"},{name:"ZDocs",icon:"📄",href:"/zdocs",bg:"#e8f0fe"},
  {name:"ZSheets",icon:"📊",href:"/zsheets",bg:"#e6f4ea"},{name:"ZSlides",icon:"🖼️",href:"/zslides",bg:"#fef7e0"},
  {name:"ZTube",icon:"▶️",href:"/ztube",bg:"#fce8e6"},{name:"ZNews",icon:"📰",href:"/znews",bg:"#e8f0fe"},
  {name:"ZBusiness",icon:"🏢",href:"/zbusiness",bg:"#fce8e6"},
];

/* ─── Personalized section (shown when logged in) ─── */
function PersonalizedSection({ user }: { user: { name: string; email: string } }) {
  const [history, setHistory] = useState<{q:string;type:string;ts:number}[]>([]);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const firstName = user.name?.split(" ")[0] || user.email.split("@")[0];

  useState(() => {
    try {
      const raw = localStorage.getItem("zoogel_search_history");
      if (raw) setHistory(JSON.parse(raw).slice(0, 5));
    } catch {}
  });

  const QUICK_LINKS = [
    {icon:"✉️",label:"ZMail",href:"/zmail"},{icon:"📍",label:"ZMaps",href:"/zmaps"},
    {icon:"📰",label:"ZNews",href:"/znews"},{icon:"☁️",label:"ZDrive",href:"/zdrive"},
    {icon:"▶️",label:"ZTube",href:"/ztube"},{icon:"💼",label:"ZJobs",href:"/zjobs"},
  ];

  return (
    <motion.div className="w-full max-w-2xl mt-5"
      initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:0.3,duration:0.4}}>

      {/* Greeting */}
      <p className="text-center text-sm font-medium text-[#5f6368] mb-4">
        {greeting}, <span className="text-[#202124] font-semibold">{firstName}</span> 👋
      </p>

      {/* Recent searches */}
      {history.length > 0 && (
        <div className="mb-4">
          <p className="text-[10px] text-[#9aa0a6] font-medium mb-2 text-center">RECENT SEARCHES</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {history.map((h, i) => (
              <Link key={i} href={`/zsearch?q=${encodeURIComponent(h.q)}&type=${h.type}`}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f8f9fa] border border-[#e8eaed] rounded-full text-xs text-[#202124] hover:bg-[#e8f0fe] hover:border-[#1a73e8] hover:text-[#1a73e8] transition-colors">
                <span className="text-[#9aa0a6]">🔍</span>{h.q}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Quick links */}
      <div className="flex items-center justify-center gap-3 flex-wrap">
        {QUICK_LINKS.map(p => (
          <Link key={p.href} href={p.href}
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl hover:bg-[#f8f9fa] transition-colors text-center">
            <span className="text-xl">{p.icon}</span>
            <span className="text-[10px] text-[#5f6368]">{p.label}</span>
          </Link>
        ))}
        <Link href="/dashboard"
          className="flex flex-col items-center gap-1 px-3 py-2 rounded-xl hover:bg-[#e8f0fe] transition-colors text-center">
          <span className="text-xl">📊</span>
          <span className="text-[10px] text-[#1a73e8] font-medium">Dashboard</span>
        </Link>
      </div>
    </motion.div>
  );
}

/* ─── Main Page ─── */
export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 80, damping: 20 });
  const y = useSpring(rawY, { stiffness: 80, damping: 20 });
  const { mounted, isLoggedIn, user } = useProductAuth("home");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left - rect.width / 2) / rect.width * 14);
    rawY.set((e.clientY - rect.top - rect.height / 2) / rect.height * 10);
  };
  const handleMouseLeave = () => { rawX.set(0); rawY.set(0); };

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-white">
      <Navbar/>

      {/* Hero */}
      <div ref={heroRef} className="flex flex-1 overflow-hidden"
        onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>

        {/* Center panel */}
        <div className="flex-1 flex flex-col items-center justify-center overflow-hidden bg-white px-6">

          {/* Logo */}
          <DynamicLogo springX={x} springY={y} className="mb-8" />

          {!mounted || !isLoggedIn
            ? <p className="text-sm text-[#5f6368] mb-5 font-medium">Search More. Discover Better.</p>
            : null}

          {/* Search */}
          <div className="w-full max-w-3xl"><SearchBar large /></div>

          {/* Personalized section — logged in only */}
          {mounted && isLoggedIn && user && <PersonalizedSection user={user} />}
        </div>


      </div>

      {/* Bottom product icon bar */}
      <div className="bg-white border-t border-[#e8eaed] py-3 px-6 flex-shrink-0">
        <div className="flex items-center gap-1 overflow-x-auto">
          {BOTTOM_PRODUCTS.map(p=>(
            <Link key={p.name} href={p.href}
              className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl hover:bg-[#f8f9fa] transition-colors shrink-0">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg" style={{background:p.bg}}>
                {p.icon}
              </div>
              <span className="text-[10px] text-[#5f6368] font-medium">{p.name}</span>
            </Link>
          ))}
          <Link href="/products"
            className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl hover:bg-[#f8f9fa] transition-colors shrink-0">
            <div className="w-9 h-9 rounded-lg bg-[#e8f0fe] flex items-center justify-center">
              <Grid3X3 size={18} className="text-[#1a73e8]"/>
            </div>
            <span className="text-[10px] text-[#1a73e8] font-semibold">View all</span>
          </Link>
        </div>
      </div>

      {/* Stats bar */}
      <div className="bg-[#f8f9fa] border-t border-[#e8eaed] py-2.5 px-6 flex-shrink-0">
        <div className="flex items-center justify-between flex-wrap gap-2">
          {[
            {icon:"🗂️",title:"30+ Products",sub:"All in One Ecosystem"},
            {icon:"⚡",title:"Real-time Data",sub:"From Global Sources"},
            {icon:"🧠",title:"AI Powered Search",sub:"Smarter. Faster. Better."},
            {icon:"👥",title:"Trusted by Millions",sub:"Built for Everyone"},
            {icon:"🔒",title:"Secure & Private",sub:"Your Data, Your Control"},
          ].map(s=>(
            <div key={s.title} className="flex items-center gap-2">
              <div className="w-7 h-7 bg-white rounded-lg border border-[#e8eaed] flex items-center justify-center text-sm shadow-sm">{s.icon}</div>
              <div><p className="text-xs font-semibold text-[#202124] leading-tight">{s.title}</p><p className="text-[10px] text-[#9aa0a6]">{s.sub}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
