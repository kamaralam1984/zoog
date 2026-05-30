import ProductPage from "@/components/products/ProductPage";

export default function ZDrivePage() {
  return (
    <ProductPage
      name="ZDrive"
      tagline="Your files, everywhere you go"
      description="Store, sync, and share your files securely in the cloud. Access anything from any device with enterprise-grade security."
      icon="☁️"
      color="yellow"
      bgFrom="from-[#fbbc04]"
      bgTo="to-[#f29900]"
      features={[
        { title: "15 GB Free Storage", desc: "Start with generous free storage for all your important files and documents.", icon: "💾" },
        { title: "Share Instantly", desc: "Share files with anyone with a simple link. Control who can view or edit.", icon: "🔗" },
        { title: "Sync Across Devices", desc: "Your files stay up to date on all your devices automatically.", icon: "🔄" },
        { title: "Offline Access", desc: "Mark files for offline access and work without internet connectivity.", icon: "📱" },
        { title: "Version History", desc: "Recover earlier versions of files for up to 30 days.", icon: "⏰" },
        { title: "Advanced Security", desc: "End-to-end encryption keeps your files private and secure.", icon: "🔒" },
      ]}
    />
  );
}
