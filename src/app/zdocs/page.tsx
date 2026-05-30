import ProductPage from "@/components/products/ProductPage";
export default function ZDocsPage() {
  return (
    <ProductPage
      name="ZDocs"
      tagline="Collaborate on documents in real-time"
      description="Create, edit, and collaborate on documents with your team. Smart formatting, AI writing assistance, and seamless sharing."
      icon="📄"
      color="blue"
      bgFrom="from-[#1a73e8]"
      bgTo="to-[#1557b0]"
      features={[
        { title: "Real-time Collaboration", desc: "Work together with your team simultaneously, see live changes.", icon: "👥" },
        { title: "AI Writing Assistant", desc: "Smart suggestions, grammar checks, and auto-formatting.", icon: "🤖" },
        { title: "Rich Formatting", desc: "Full formatting tools: headings, tables, images, code blocks.", icon: "✍️" },
        { title: "Comment & Review", desc: "Add comments, suggest edits, and track changes easily.", icon: "💬" },
        { title: "Export Anywhere", desc: "Export to PDF, Word, Markdown, or HTML with one click.", icon: "📤" },
        { title: "Template Library", desc: "100+ professional templates for any document type.", icon: "📋" },
      ]}
      comingSoon
    />
  );
}
