import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BRAND_COLORS = {
  blue: "#1a73e8",
  red: "#ea4335",
  yellow: "#fbbc04",
  green: "#34a853",
  white: "#ffffff",
};

export const PRODUCTS = [
  { id: "zsearch", name: "ZSearch", icon: "🔍", desc: "Web & Universal Search", href: "/zsearch", color: "blue" },
  { id: "zmail", name: "ZMail", icon: "✉️", desc: "Smart Email Platform", href: "/zmail", color: "red" },
  { id: "zmaps", name: "ZMaps", icon: "🗺️", desc: "Maps & Navigation", href: "/zmaps", color: "green" },
  { id: "zdrive", name: "ZDrive", icon: "☁️", desc: "Cloud Storage", href: "/zdrive", color: "yellow" },
  { id: "zdocs", name: "ZDocs", icon: "📄", desc: "Documents & Office", href: "/zdocs", color: "blue" },
  { id: "ztube", name: "ZTube", icon: "▶️", desc: "Video Platform", href: "/ztube", color: "red" },
  { id: "znews", name: "ZNews", icon: "📰", desc: "News & Trends", href: "/znews", color: "green" },
  { id: "zbusiness", name: "ZBusiness", icon: "🏢", desc: "Business Intelligence", href: "/zbusiness", color: "blue" },
  { id: "zsoftware", name: "ZSoftware", icon: "💻", desc: "Software Directory", href: "/zsoftware", color: "yellow" },
  { id: "zstartups", name: "ZStartups", icon: "🚀", desc: "Startup Discovery", href: "/zstartups", color: "red" },
  { id: "zcreators", name: "ZCreators", icon: "🎨", desc: "Creator Directory", href: "/zcreators", color: "green" },
  { id: "zjobs", name: "ZJobs", icon: "💼", desc: "Jobs & Careers", href: "/zjobs", color: "blue" },
  { id: "zmarket", name: "ZMarket", icon: "🛒", desc: "Marketplace", href: "/zmarket", color: "yellow" },
  { id: "zresearch", name: "ZResearch", icon: "🔬", desc: "Research & Academic", href: "/zresearch", color: "red" },
  { id: "zknowledge", name: "ZKnowledge", icon: "📚", desc: "Knowledge Base", href: "/zknowledge", color: "green" },
  { id: "zdeveloper", name: "ZDeveloper", icon: "⚡", desc: "APIs & Developer Tools", href: "/zdeveloper", color: "blue" },
  { id: "zads", name: "ZAds", icon: "📊", desc: "Advertising Platform", href: "/zads", color: "yellow" },
  { id: "zsheets", name: "ZSheets", icon: "📊", desc: "Spreadsheets", href: "/zsheets", color: "green" },
  { id: "zslides", name: "ZSlides", icon: "🖼️", desc: "Presentations", href: "/zslides", color: "red" },
];

export const SEARCH_CATEGORIES = [
  "Web", "Business", "Software", "Startups", "Images", "Videos",
  "News", "Research", "Jobs", "Maps", "Code", "Academic",
];

export const TRENDING_TOPICS = [
  "AI Tools 2025", "Startup Funding", "Open Source Software",
  "India Tech Scene", "Global Markets", "Space Missions",
  "Climate Tech", "Web Development", "Machine Learning",
];
