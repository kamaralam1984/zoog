"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/lib/utils";

const COLOR_MAP: Record<string, string> = {
  blue: "bg-[#e8f0fe] text-[#1a73e8]",
  red: "bg-[#fce8e6] text-[#ea4335]",
  yellow: "bg-[#fef7e0] text-[#f29900]",
  green: "bg-[#e6f4ea] text-[#34a853]",
};

export default function ProductGrid() {
  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-16">
      <div className="text-center mb-10">
        <h2 className="text-2xl font-semibold text-[#202124]">Everything you need, in one ecosystem</h2>
        <p className="text-[#5f6368] mt-2">Explore the full suite of Zoogel products</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {PRODUCTS.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.35 }}
            viewport={{ once: true }}
          >
            <Link
              href={product.href}
              className="product-card flex flex-col items-center gap-2 p-4 rounded-2xl border border-[#f1f3f4] bg-white hover:border-[#dadce0] group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${COLOR_MAP[product.color]}`}>
                {product.icon}
              </div>
              <span className="text-sm font-semibold text-[#202124] group-hover:text-[#1a73e8] transition-colors">
                {product.name}
              </span>
              <span className="text-xs text-[#5f6368] text-center leading-tight">{product.desc}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
