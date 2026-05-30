import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Zoogel – Search More. Discover Better.",
  description: "The Complete Internet Discovery Ecosystem. Search, discover, and explore the web with Zoogel.",
  keywords: "search engine, business discovery, software directory, startup directory, knowledge graph",
  icons: {
    icon: "/zoogel-logo.png",
    apple: "/zoogel-logo.png",
    shortcut: "/zoogel-logo.png",
  },
  openGraph: {
    title: "Zoogel – Search More. Discover Better.",
    description: "The Complete Internet Discovery Ecosystem",
    type: "website",
    images: [{ url: "/zoogel-logo.png", width: 1024, height: 1024, alt: "Zoogel" }],
  },
  twitter: {
    card: "summary",
    title: "Zoogel – Search More. Discover Better.",
    images: ["/zoogel-logo.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-[#202124]">
        {children}
      </body>
    </html>
  );
}
