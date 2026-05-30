import ProductPage from "@/components/products/ProductPage";
export default function ZResearchPage() {
  return (
    <ProductPage
      name="ZResearch"
      tagline="Academic search powered by open knowledge"
      description="Search millions of research papers, academic publications, and scientific data from OpenAlex, Crossref, and arXiv — all in one place."
      icon="🔬"
      color="blue"
      bgFrom="from-[#1a73e8]"
      bgTo="to-[#0d47a1]"
      features={[
        { title: "100M+ Papers", desc: "Access over 100 million scholarly articles and research papers from top journals.", icon: "📄" },
        { title: "Citation Graph", desc: "Explore citation networks to discover related research and key papers.", icon: "🕸️" },
        { title: "Open Access", desc: "Filter for freely accessible papers. No paywall required for open access content.", icon: "🔓" },
        { title: "Author Profiles", desc: "Discover researchers, their publications, and h-index metrics.", icon: "👤" },
        { title: "Topic Maps", desc: "Visualize research landscapes and find emerging fields.", icon: "🗺️" },
        { title: "PDF Search", desc: "Full-text search inside PDF documents for exact phrases and concepts.", icon: "🔍" },
      ]}
    />
  );
}
