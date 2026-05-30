import Link from "next/link";
import { PRODUCTS } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const COLOR_MAP: Record<string, string> = {
  blue: "bg-[#e8f0fe] text-[#1a73e8] border-[#c5d8fc]",
  red: "bg-[#fce8e6] text-[#ea4335] border-[#f5c2be]",
  yellow: "bg-[#fef7e0] text-[#f29900] border-[#fde9a4]",
  green: "bg-[#e6f4ea] text-[#34a853] border-[#c3e6cb]",
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#202124] mb-3">Zoogel Products</h1>
          <p className="text-lg text-[#5f6368]">Everything you need in one ecosystem</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              href={product.href}
              className={`product-card flex flex-col items-center gap-3 p-6 rounded-2xl border-2 ${COLOR_MAP[product.color]}`}
            >
              <span className="text-4xl">{product.icon}</span>
              <span className="text-base font-bold text-[#202124]">{product.name}</span>
              <span className="text-xs text-center text-[#5f6368] leading-tight">{product.desc}</span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
