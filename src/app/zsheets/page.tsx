import ProductPage from "@/components/products/ProductPage";
export default function ZSheetsPage() {
  return (
    <ProductPage name="ZSheets" tagline="Powerful spreadsheets in the cloud" description="Create, analyze, and collaborate on spreadsheets with AI-powered formulas, charts, and data insights." icon="📊" color="green" bgFrom="from-[#34a853]" bgTo="to-[#1e8e3e]"
      features={[
        { title: "Smart Formulas", desc: "AI suggests formulas as you type. Handles complex calculations easily.", icon: "🧮" },
        { title: "Charts & Graphs", desc: "Visualize data with beautiful, interactive charts in seconds.", icon: "📈" },
        { title: "Real-time Collaboration", desc: "Multiple users can edit the same sheet simultaneously.", icon: "👥" },
        { title: "Data Import", desc: "Import from CSV, Excel, Google Sheets, or any database.", icon: "📥" },
        { title: "Pivot Tables", desc: "Summarize large datasets with powerful pivot table tools.", icon: "🔄" },
        { title: "API Integration", desc: "Connect spreadsheets to live data via ZDeveloper APIs.", icon: "⚡" },
      ]} comingSoon />
  );
}
