import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#e8f0fe] to-white py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-[#202124] mb-4">
              About <span className="logo-gradient">Zoogel</span>
            </h1>
            <p className="text-xl text-[#5f6368] mb-8">
              Building the world&apos;s most comprehensive internet discovery ecosystem
            </p>
          </div>
        </section>

        {/* Mission */}
        <section className="max-w-4xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#202124] mb-4">Our Mission</h2>
              <p className="text-[#5f6368] leading-relaxed mb-4">
                Zoogel is building a world-class internet platform that combines search, discovery, knowledge,
                business intelligence, maps, mail, cloud storage, and global information into one ecosystem.
              </p>
              <p className="text-[#5f6368] leading-relaxed">
                We believe that finding information should be simple, fast, and comprehensive. Whether you&apos;re
                searching for a business, discovering a startup, or exploring knowledge — Zoogel is your
                trusted companion on the internet.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Google-level Simplicity", icon: "⚡" },
                { label: "Apple-level Polish", icon: "✨" },
                { label: "Stripe-level Quality", icon: "🎯" },
                { label: "Human-centered Design", icon: "❤️" },
              ].map((item) => (
                <div key={item.label} className="p-4 bg-[#f8f9fa] rounded-2xl text-center border border-[#dadce0]">
                  <p className="text-3xl mb-2">{item.icon}</p>
                  <p className="text-sm font-medium text-[#202124]">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-[#f8f9fa] py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-[#202124] text-center mb-10">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Openness", desc: "We believe in open access to information and building on open standards.", icon: "🌐", color: "#1a73e8" },
                { title: "Quality", desc: "Every product we ship meets the highest standards of design and engineering.", icon: "⭐", color: "#ea4335" },
                { title: "Discovery", desc: "We make it easier for people to find what they're looking for online.", icon: "🔭", color: "#34a853" },
                { title: "Privacy", desc: "User data is protected with enterprise-grade security and transparency.", icon: "🔒", color: "#f29900" },
                { title: "Speed", desc: "Fast search, fast loading, fast discovery. Speed is a feature.", icon: "⚡", color: "#ea4335" },
                { title: "Scale", desc: "Built to serve billions of users with global infrastructure.", icon: "🌍", color: "#1a73e8" },
              ].map((v) => (
                <div key={v.title} className="p-6 bg-white rounded-2xl border border-[#dadce0]">
                  <span className="text-3xl">{v.icon}</span>
                  <h3 className="text-lg font-semibold text-[#202124] mt-3 mb-2" style={{ color: v.color }}>{v.title}</h3>
                  <p className="text-sm text-[#5f6368] leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-6 text-center">
          <h2 className="text-3xl font-bold text-[#202124] mb-4">Join the Discovery Revolution</h2>
          <p className="text-[#5f6368] mb-8">Be part of the future of internet search and discovery</p>
          <Link href="/signin" className="px-8 py-3 bg-[#1a73e8] text-white font-semibold rounded-full hover:bg-[#1557b0] transition-colors">
            Get Started Free
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
