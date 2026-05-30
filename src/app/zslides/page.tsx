import ProductPage from "@/components/products/ProductPage";
export default function ZSlidesPage() {
  return (
    <ProductPage name="ZSlides" tagline="Presentations that impress" description="Build stunning presentations with AI design assistance, professional templates, and real-time collaboration." icon="🖼️" color="red" bgFrom="from-[#ea4335]" bgTo="to-[#c5221f]"
      features={[
        { title: "AI Design", desc: "Describe your slide and AI creates the layout and content.", icon: "🤖" },
        { title: "500+ Templates", desc: "Professional slide templates for every occasion and industry.", icon: "🎨" },
        { title: "Animations", desc: "Smooth, professional animations to bring slides to life.", icon: "✨" },
        { title: "Live Presenting", desc: "Present online with audience Q&A and live polling.", icon: "📢" },
        { title: "Export & Share", desc: "Export to PDF or PowerPoint, share with a link.", icon: "📤" },
        { title: "Brand Kit", desc: "Apply your brand colors, fonts, and logo to all slides.", icon: "🏷️" },
      ]} comingSoon />
  );
}
