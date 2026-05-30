"use client";

import { TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { TRENDING_TOPICS } from "@/lib/utils";

const TREND_ITEMS = [
  { topic: "AI Tools 2025", count: "2.4M searches", tag: "Technology", color: "blue" },
  { topic: "Startup Funding India", count: "890K searches", tag: "Startups", color: "green" },
  { topic: "Open Source Tools", count: "1.2M searches", tag: "Software", color: "yellow" },
  { topic: "ISRO Moon Mission", count: "3.1M searches", tag: "Science", color: "red" },
  { topic: "IPL 2025 Results", count: "8.5M searches", tag: "Sports", color: "blue" },
  { topic: "Electric Vehicles India", count: "1.8M searches", tag: "Business", color: "green" },
];

const COLOR_MAP: Record<string, string> = {
  blue: "bg-[#e8f0fe] text-[#1a73e8]",
  red: "bg-[#fce8e6] text-[#ea4335]",
  yellow: "bg-[#fef7e0] text-[#f29900]",
  green: "bg-[#e6f4ea] text-[#34a853]",
};

export default function TrendingSection() {
  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <TrendingUp size={20} className="text-[#ea4335]" />
          <h2 className="text-xl font-semibold text-[#202124]">Trending Now</h2>
        </div>
        <Link href="/trends" className="flex items-center gap-1 text-sm text-[#1a73e8] hover:underline">
          See all trends <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {TREND_ITEMS.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            viewport={{ once: true }}
          >
            <Link
              href={`/zsearch?q=${encodeURIComponent(item.topic)}`}
              className="flex items-center gap-3 p-4 bg-white rounded-xl border border-[#f1f3f4] hover:border-[#dadce0] hover:shadow-md transition-all group"
            >
              <div className="w-8 h-8 rounded-full bg-[#f8f9fa] flex items-center justify-center text-lg font-bold text-[#9aa0a6]">
                {i + 1}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#202124] group-hover:text-[#1a73e8] transition-colors truncate">
                  {item.topic}
                </p>
                <p className="text-xs text-[#9aa0a6]">{item.count}</p>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${COLOR_MAP[item.color]}`}>
                {item.tag}
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
