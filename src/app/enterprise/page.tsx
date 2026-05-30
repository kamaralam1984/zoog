"use client";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const PLANS = [
  {
    name: "Business",
    price: "₹14,999",
    period: "/month",
    seats: "Up to 25 seats",
    color: "#1a73e8",
    border: "#1a73e8",
    cta: "Start Free Trial",
    ctaBg: "#1a73e8",
    badge: null,
    features: [
      "All Zoogel apps — unlimited",
      "25 user seats",
      "50GB ZDrive storage per user",
      "Priority email support",
      "Admin dashboard & user management",
      "SSO (Google Workspace, Azure AD)",
      "API access — 25,000 calls/day",
      "Custom subdomain (yourco.zoogel.app)",
      "Monthly usage reports",
      "99.5% uptime SLA",
    ],
  },
  {
    name: "Enterprise",
    price: "₹39,999",
    period: "/month",
    seats: "Up to 200 seats",
    color: "#34a853",
    border: "#34a853",
    cta: "Start Free Trial",
    ctaBg: "#34a853",
    badge: "Most Popular",
    features: [
      "Everything in Business",
      "200 user seats",
      "1TB ZDrive storage per user",
      "Dedicated account manager",
      "Phone + Slack support (4hr SLA)",
      "Advanced SSO + SAML 2.0",
      "API access — 200,000 calls/day",
      "Custom branding & white-label",
      "Audit logs & compliance reports",
      "GraphQL API access",
      "Qdrant vector DB access",
      "99.9% uptime SLA",
    ],
  },
  {
    name: "Enterprise+",
    price: "Custom",
    period: "",
    seats: "Unlimited seats",
    color: "#202124",
    border: "#202124",
    cta: "Contact Sales",
    ctaBg: "#202124",
    badge: "Custom",
    features: [
      "Everything in Enterprise",
      "Unlimited seats",
      "Unlimited ZDrive storage",
      "On-premise or private cloud deploy",
      "Custom SLA (up to 99.99%)",
      "Dedicated infra & IP range",
      "24/7 phone support (1hr SLA)",
      "Quarterly business reviews",
      "Custom API rate limits",
      "Data residency (India DC)",
      "SOC 2 Type II, ISO 27001",
      "VAPT security reports",
      "Custom integrations & SDK",
    ],
  },
];

const ENTERPRISE_FEATURES = [
  {
    emoji: "🔐",
    title: "Enterprise-Grade Security",
    desc: "SSO, SAML 2.0, MFA enforcement, IP allowlisting, end-to-end encryption, and SOC 2 Type II compliance out of the box.",
  },
  {
    emoji: "🏗️",
    title: "Dedicated Infrastructure",
    desc: "Your own isolated cloud environment on Enterprise+ plans. No shared resources, guaranteed performance, and data residency in India.",
  },
  {
    emoji: "📊",
    title: "Admin Control Center",
    desc: "Centralised admin dashboard to manage users, roles, permissions, API keys, storage quotas, and usage analytics across your organisation.",
  },
  {
    emoji: "🤖",
    title: "AI for Your Team",
    desc: "Golu AI with your organisation's knowledge base. Fine-tune responses with internal docs, FAQs, and company data for smarter internal answers.",
  },
  {
    emoji: "🔗",
    title: "Deep Integrations",
    desc: "Native connectors for Slack, Microsoft Teams, Jira, Salesforce, SAP, and 50+ enterprise tools. Custom integrations available on Enterprise+.",
  },
  {
    emoji: "📈",
    title: "Advanced Analytics",
    desc: "Organisation-wide usage reports, search analytics, AI query logs, and performance dashboards with custom date ranges and CSV export.",
  },
  {
    emoji: "🌍",
    title: "Multi-Region Support",
    desc: "Deploy Zoogel across multiple geographies. Data residency options for India, Singapore, and EU to meet local compliance requirements.",
  },
  {
    emoji: "🛡️",
    title: "SLA-Backed Reliability",
    desc: "99.5% to 99.99% uptime SLAs depending on plan. Proactive incident management, real-time status page, and financial SLA credits.",
  },
];

const USE_CASES = [
  { emoji: "🏦", title: "Banking & Finance", desc: "Secure document collaboration, regulatory research, and AI-powered market intelligence for BFSI teams." },
  { emoji: "🏥", title: "Healthcare", desc: "Compliant data handling for medical records, research collaboration, and patient intelligence tools." },
  { emoji: "🏭", title: "Manufacturing", desc: "Supplier discovery, regulatory search, market analysis, and cross-team document management at scale." },
  { emoji: "🎓", title: "Education", desc: "Research tools, collaborative docs for faculty, knowledge graph access, and student management integrations." },
  { emoji: "🏢", title: "Consulting & Advisory", desc: "Business intelligence, client research, proposal collaboration, and market data aggregation in one platform." },
  { emoji: "🛒", title: "E-Commerce & Retail", desc: "Product intelligence, supplier research, competitor monitoring, and market trend analysis at enterprise scale." },
];

const FAQ = [
  { q: "Can I add more seats later?", a: "Yes — you can add seats at any time. Additional seats are prorated and billed at the same rate. There is no minimum commitment beyond your initial plan period." },
  { q: "Is there a free trial?", a: "Business and Enterprise plans include a 14-day free trial with full access. No credit card required. Enterprise+ trials are arranged individually with the sales team." },
  { q: "What does 'on-premise deployment' mean?", a: "Enterprise+ customers can deploy Zoogel on their own infrastructure (cloud or physical) — including all services, databases, and AI models. Your data never leaves your environment." },
  { q: "How does SSO work?", a: "Zoogel supports SAML 2.0 and OIDC-based SSO, compatible with Google Workspace, Azure AD, Okta, and any SAML-compliant identity provider. Setup takes under 30 minutes with our guided wizard." },
  { q: "What compliance certifications does Zoogel hold?", a: "Enterprise+ plans include SOC 2 Type II reports, ISO 27001 alignment documentation, VAPT security assessment reports, and GDPR-compliant data processing agreements." },
  { q: "Can Golu AI be trained on our internal data?", a: "Yes — Enterprise and Enterprise+ plans allow you to upload internal documents, FAQs, and knowledge bases to create a custom Golu AI instance that answers company-specific questions with your data." },
];

export default function EnterprisePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-r from-[#202124] to-[#37474F] py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-xs px-3 py-1 rounded-full mb-4">
            🏢 Zoogel Enterprise
          </div>
          <h1 className="text-4xl font-black text-white mb-4">
            Zoogel for Your Organisation
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            The complete Zoogel platform — search, AI, docs, maps, business intelligence, and developer APIs — built for enterprise teams with the security, compliance, and scale you need.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/signin" className="px-6 py-3 bg-white text-[#202124] font-bold rounded-full hover:bg-gray-100 transition-colors">
              Start Free Trial
            </Link>
            <Link href="/signin" className="px-6 py-3 bg-transparent text-white font-semibold rounded-full border border-white/40 hover:border-white transition-colors">
              Talk to Sales →
            </Link>
          </div>
        </div>
      </div>

      {/* Trust stats */}
      <div className="bg-white border-b border-[#e8eaed] py-5">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: "Enterprise Customers", value: "120+", color: "#1a73e8" },
            { label: "Countries", value: "8", color: "#34a853" },
            { label: "Uptime (12mo)", value: "99.97%", color: "#ea4335" },
            { label: "Data Residency", value: "India", color: "#f29900" },
          ].map(s => (
            <div key={s.label}>
              <p className="text-2xl font-black" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-[#9aa0a6] mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-12">

        {/* Pricing */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-black text-[#202124] mb-2">Enterprise Plans</h2>
            <p className="text-sm text-[#5f6368]">All plans include a 14-day free trial. Cancel anytime.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {PLANS.map(plan => (
              <div key={plan.name} className="bg-white rounded-2xl border-2 p-6 flex flex-col relative"
                style={{ borderColor: plan.border }}>
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-white text-[10px] font-bold px-3 py-0.5 rounded-full whitespace-nowrap"
                    style={{ background: plan.color }}>
                    {plan.badge}
                  </div>
                )}
                <div className="mb-4">
                  <p className="text-sm font-bold text-[#202124]">{plan.name}</p>
                  <div className="flex items-baseline gap-1 mt-1 mb-0.5">
                    <span className="text-2xl font-black text-[#202124]">{plan.price}</span>
                    {plan.period && <span className="text-xs text-[#9aa0a6]">{plan.period}</span>}
                  </div>
                  <p className="text-xs text-[#9aa0a6]">{plan.seats}</p>
                </div>
                <ul className="space-y-1.5 flex-1 mb-5">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-1.5 text-xs text-[#5f6368]">
                      <span style={{ color: plan.color }} className="shrink-0 mt-0.5 font-bold">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/signin"
                  className="block text-center py-2.5 rounded-xl text-sm font-bold text-white transition-colors hover:opacity-90"
                  style={{ background: plan.ctaBg }}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Enterprise Features */}
        <section>
          <h2 className="text-xl font-bold text-[#202124] mb-5">Built for Enterprise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ENTERPRISE_FEATURES.map(f => (
              <div key={f.title} className="bg-white rounded-2xl border border-[#e8eaed] p-5 hover:shadow-sm transition-all">
                <div className="text-2xl mb-2">{f.emoji}</div>
                <p className="text-sm font-bold text-[#202124] mb-1">{f.title}</p>
                <p className="text-xs text-[#5f6368] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Use Cases */}
        <section className="bg-white rounded-2xl border border-[#e8eaed] p-6">
          <h2 className="text-xl font-bold text-[#202124] mb-5">Who Uses Zoogel Enterprise?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {USE_CASES.map(u => (
              <div key={u.title} className="flex items-start gap-3 p-3 bg-[#f8f9fa] rounded-xl">
                <span className="text-2xl shrink-0">{u.emoji}</span>
                <div>
                  <p className="text-sm font-bold text-[#202124] mb-0.5">{u.title}</p>
                  <p className="text-xs text-[#5f6368] leading-relaxed">{u.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl border border-[#e8eaed] p-6">
          <h2 className="text-xl font-bold text-[#202124] mb-5">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {FAQ.map(({ q, a }) => (
              <div key={q} className="border-b border-[#e8eaed] last:border-0 pb-4 last:pb-0">
                <p className="text-sm font-semibold text-[#202124] mb-1.5">{q}</p>
                <p className="text-sm text-[#5f6368] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-[#202124] to-[#1a1a2e] rounded-2xl p-10 text-white text-center">
          <h2 className="text-2xl font-black mb-3">Ready to Deploy Zoogel Across Your Organisation?</h2>
          <p className="text-gray-300 text-sm mb-8 max-w-xl mx-auto leading-relaxed">
            Our enterprise sales team will assess your requirements, design a custom plan, and provide a live demo tailored to your industry and use case.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/signin" className="px-8 py-3.5 bg-white text-[#202124] font-bold rounded-full hover:bg-gray-100 transition-colors">
              Start 14-Day Free Trial
            </Link>
            <Link href="/signin" className="px-8 py-3.5 bg-white/10 text-white font-semibold rounded-full border border-white/20 hover:bg-white/20 transition-colors">
              Schedule a Demo →
            </Link>
          </div>
          <p className="text-gray-400 text-xs mt-4">No credit card · No commitment · Response within 4 hours</p>
        </section>
      </div>

      <Footer />
    </div>
  );
}
