"use client";

import { useState } from "react";
import { Play, ThumbsUp, Eye, Clock } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const CATEGORIES = ["All", "Technology", "Science", "Business", "Education", "Entertainment", "News"];
const VIDEOS = [
  { title: "Building AI Products in 2025 - Complete Guide", channel: "TechFounders", views: "1.2M", time: "18:42", cat: "Technology", emoji: "🤖", ago: "3 days ago" },
  { title: "How India's Startup Ecosystem is Changing the World", channel: "Startup India", views: "890K", time: "24:15", cat: "Business", emoji: "🚀", ago: "1 week ago" },
  { title: "ISRO's Next Moon Mission - Deep Dive Analysis", channel: "SpaceInsights", views: "2.1M", time: "32:08", cat: "Science", emoji: "🌙", ago: "2 days ago" },
  { title: "Quantum Computing Explained Simply", channel: "ScienceSimplified", views: "560K", time: "15:22", cat: "Education", emoji: "⚛️", ago: "5 days ago" },
  { title: "Top Open Source Tools for Developers in 2025", channel: "DevCode", views: "780K", time: "20:33", cat: "Technology", emoji: "💻", ago: "4 days ago" },
  { title: "Climate Tech Startups Raising Billions", channel: "GreenFuture", views: "340K", time: "12:45", cat: "Business", emoji: "🌱", ago: "1 day ago" },
];

export default function ZTubePage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? VIDEOS : VIDEOS.filter(v => v.cat === activeCategory);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="bg-gradient-to-r from-[#ea4335] to-[#c5221f] py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          <Play size={32} className="text-white fill-white" />
          <div>
            <h1 className="text-2xl font-bold text-white">ZTube</h1>
            <p className="text-red-100 text-sm">Discover videos from across the internet</p>
          </div>
        </div>
      </div>

      <div className="border-b border-[#dadce0] bg-white px-6 py-3">
        <div className="max-w-6xl mx-auto flex gap-2 overflow-x-auto">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeCategory === cat ? "bg-[#ea4335] text-white" : "bg-[#f1f3f4] text-[#5f6368]"}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((v, i) => (
            <div key={i} className="product-card bg-white rounded-2xl overflow-hidden border border-[#f1f3f4] hover:border-[#dadce0] cursor-pointer group">
              <div className="relative h-48 bg-gradient-to-br from-[#f8f9fa] to-[#e8f0fe] flex items-center justify-center text-6xl">
                {v.emoji}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play size={24} className="text-[#ea4335] fill-[#ea4335] ml-1" />
                  </div>
                </div>
                <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded font-medium">{v.time}</span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-[#202124] text-sm leading-snug mb-2 group-hover:text-[#ea4335] transition-colors">{v.title}</h3>
                <p className="text-xs text-[#5f6368] mb-2">{v.channel}</p>
                <div className="flex items-center gap-3 text-xs text-[#9aa0a6]">
                  <span className="flex items-center gap-1"><Eye size={11} /> {v.views}</span>
                  <span className="flex items-center gap-1"><Clock size={11} /> {v.ago}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
