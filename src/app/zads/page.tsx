import ProductPage from "@/components/products/ProductPage";
export default function ZAdsPage() {
  return (
    <ProductPage
      name="ZAds"
      tagline="Reach your audience across the Zoogel network"
      description="Advertise on Zoogel's search, news, business, and discovery platforms. Reach millions of engaged users with precision targeting."
      icon="📊"
      color="yellow"
      bgFrom="from-[#fbbc04]"
      bgTo="to-[#e65100]"
      features={[
        { title: "Search Ads", desc: "Appear at the top of ZSearch results for relevant queries.", icon: "🔍" },
        { title: "Display Network", desc: "Banner and native ads across all Zoogel products.", icon: "🖼️" },
        { title: "Business Listings", desc: "Premium placement in ZBusiness directory and maps.", icon: "🏢" },
        { title: "Targeting Options", desc: "Demographic, geographic, interest, and behavioral targeting.", icon: "🎯" },
        { title: "Real-time Analytics", desc: "Live campaign performance, clicks, impressions, and conversions.", icon: "📈" },
        { title: "Budget Control", desc: "Set daily budgets, CPC/CPM bids, and pause anytime.", icon: "💰" },
      ]}
      comingSoon
    />
  );
}
