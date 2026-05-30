import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  Products: [
    { name: "ZSearch", href: "/zsearch" },
    { name: "ZMail", href: "/zmail" },
    { name: "ZMaps", href: "/zmaps" },
    { name: "ZDrive", href: "/zdrive" },
    { name: "ZTube", href: "/ztube" },
    { name: "ZNews", href: "/znews" },
  ],
  Discover: [
    { name: "Businesses", href: "/zbusiness" },
    { name: "Startups", href: "/zstartups" },
    { name: "Software", href: "/zsoftware" },
    { name: "Creators", href: "/zcreators" },
    { name: "Jobs", href: "/zjobs" },
    { name: "Research", href: "/zresearch" },
  ],
  Developers: [
    { name: "API Hub", href: "/zdeveloper" },
    { name: "Documentation", href: "/zdeveloper/docs" },
    { name: "Analytics", href: "/zdeveloper/analytics" },
    { name: "ZAds Platform", href: "/zads" },
  ],
  Company: [
    { name: "About", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Careers", href: "/careers" },
    { name: "Press", href: "/press" },
    { name: "Privacy", href: "/privacy" },
    { name: "Terms", href: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#f8f9fa] border-t border-[#dadce0] mt-auto">
      <div className="max-w-[1400px] mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-sm font-semibold text-[#202124] mb-3">{section}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-[#5f6368] hover:text-[#1a73e8] transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#dadce0] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Image src="/zoogel-logo.png" alt="Zoogel" width={24} height={24} className="object-contain" />
            <span className="text-sm font-semibold text-[#5f6368]">Zoogel</span>
            <span className="text-sm text-[#9aa0a6] ml-2">© 2025 Zoogel Inc.</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-[#9aa0a6]">
            <span>Search More.</span>
            <span className="text-[#1a73e8] font-medium">Discover Better.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
