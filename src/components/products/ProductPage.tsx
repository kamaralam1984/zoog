import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface ProductPageProps {
  name: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  bgFrom: string;
  bgTo: string;
  features: { title: string; desc: string; icon: string }[];
  comingSoon?: boolean;
}

export default function ProductPage({ name, tagline, description, icon, bgFrom, bgTo, features, comingSoon }: ProductPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className={`bg-gradient-to-r ${bgFrom} ${bgTo} py-16 px-6`}>
        <div className="max-w-5xl mx-auto text-center">
          <div className="text-6xl mb-4">{icon}</div>
          <h1 className="text-4xl font-bold text-white mb-3">{name}</h1>
          <p className="text-xl text-white/80 mb-6">{tagline}</p>
          {comingSoon && (
            <span className="inline-block px-4 py-1.5 bg-white/20 text-white text-sm font-medium rounded-full">
              Coming Soon
            </span>
          )}
          {!comingSoon && (
            <Link href="/signin" className="inline-block px-8 py-3 bg-white text-gray-800 font-semibold rounded-full hover:bg-gray-100 transition-colors">
              Get Started Free
            </Link>
          )}
        </div>
      </div>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-14">
        <p className="text-lg text-[#5f6368] text-center mb-12 max-w-2xl mx-auto">{description}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="p-6 bg-white rounded-2xl border border-[#f1f3f4] hover:shadow-md transition-all">
              <div className="text-4xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-[#202124] mb-2">{f.title}</h3>
              <p className="text-sm text-[#5f6368] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
