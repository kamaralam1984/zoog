import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { generateHashtags, truncate } from "@/lib/seo";

export const revalidate = 3600;

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

interface Props { params: Promise<{ username: string }> }

async function fetchCreator(username: string) {
  try {
    const res = await fetch(`${API}/github/user/${encodeURIComponent(username)}`, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return res.json();
  } catch { return null; }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const c = await fetchCreator(username);
  const name = c?.name || username;
  const desc = truncate(`${name} (@${username}) is a developer and creator on Zoogel. ${c?.bio || ""} ${c?.public_repos ? c.public_repos + " repositories." : ""} ${c?.followers ? c.followers + " followers." : ""}`);

  return {
    title: `${name} (@${username}) — Developer Profile | Zoogel Creators`,
    description: desc,
    keywords: [name, username, "developer", "creator", "programmer", "GitHub", c?.location || "", "open source"].join(", "),
    alternates: { canonical: `/creator/${username}` },
    openGraph: { title: `${name} — Creator Profile`, description: desc, type: "profile", images: c?.avatar_url ? [{ url: c.avatar_url, alt: name }] : [{ url: "/zoogel-logo.png" }] },
    twitter: { card: "summary", title: `${name} (@${username})`, description: desc },
    robots: { index: true, follow: true },
  };
}

export default async function CreatorPage({ params }: Props) {
  const { username } = await params;
  const c = await fetchCreator(username);

  // Even if API fails, show a placeholder (don't 404 for creators)
  const name = c?.name || username;
  const hashtags = generateHashtags(["Developer", "Creator", "OpenSource", c?.location?.split(",")[0] || "", "GitHub", "Programmer", "Code"]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    url: `https://github.com/${username}`,
    sameAs: [`https://github.com/${username}`],
    description: c?.bio,
    image: c?.avatar_url,
    address: c?.location ? { "@type": "PostalAddress", addressLocality: c.location } : undefined,
  };

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #1a0533 0%, #0d1b4b 50%, #1a0533 100%)" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Gradient header */}
      <div className="border-b border-purple-900/30 bg-gradient-to-r from-purple-900/50 to-pink-900/30">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <nav className="text-xs text-purple-400 mb-5 flex items-center gap-1">
            <Link href="/" className="hover:text-purple-200">Zoogel</Link>
            <span>›</span>
            <Link href="/zcreators" className="hover:text-purple-200">Creators</Link>
            <span>›</span>
            <span className="text-purple-200">@{username}</span>
          </nav>

          <div className="flex items-start gap-5">
            {c?.avatar_url ? (
              <img src={c.avatar_url} alt={name} className="w-24 h-24 rounded-full border-4 border-purple-500/50 shadow-2xl shrink-0" />
            ) : (
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#E91E63] to-[#7B2FBE] flex items-center justify-center text-white text-4xl font-black border-4 border-purple-500/50 shadow-2xl shrink-0">
                {username[0].toUpperCase()}
              </div>
            )}
            <div className="flex-1">
              <h1 className="text-3xl font-black text-white mb-1">{name}</h1>
              <p className="text-purple-300 text-sm mb-1">@{username}</p>
              {c?.bio && <p className="text-purple-200 text-sm leading-relaxed max-w-lg">{c.bio}</p>}
              {c?.location && <p className="text-purple-400 text-sm mt-1">📍 {c.location}</p>}
              <div className="flex items-center gap-4 mt-3 text-sm flex-wrap">
                {c?.followers != null && <span className="text-white font-bold">{c.followers.toLocaleString()} <span className="text-purple-400 font-normal">followers</span></span>}
                {c?.following != null && <span className="text-white font-bold">{c.following.toLocaleString()} <span className="text-purple-400 font-normal">following</span></span>}
                {c?.public_repos != null && <span className="text-white font-bold">{c.public_repos} <span className="text-purple-400 font-normal">repos</span></span>}
              </div>
            </div>
            <a href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer"
              className="px-4 py-2 bg-white/10 border border-purple-500/50 text-white text-sm font-medium rounded-xl hover:bg-white/20 transition-colors shrink-0">
              GitHub Profile →
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          {/* Stats grid */}
          {c && (
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Repositories", value: c.public_repos || 0, icon: "📦" },
                { label: "Followers", value: c.followers?.toLocaleString() || 0, icon: "👥" },
                { label: "Gists", value: c.public_gists || 0, icon: "📝" },
              ].map(s => (
                <div key={s.label} className="bg-white/5 border border-purple-800/30 rounded-2xl p-4 text-center">
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <p className="text-lg font-bold text-white">{s.value}</p>
                  <p className="text-[10px] text-purple-400">{s.label}</p>
                </div>
              ))}
            </div>
          )}

          {/* About the creator */}
          <section className="bg-white/5 border border-purple-800/30 rounded-2xl p-5">
            <h2 className="text-sm font-bold text-white mb-3">About {name} as a Creator</h2>
            <p className="text-purple-200 text-sm leading-relaxed mb-3">
              {name} (@{username}) is a developer and creator building in public on the Zoogel Creators platform.
              {c?.bio ? ` ${c.bio}` : ""} Creators on Zoogel are discovered through their open-source contributions, GitHub activity, and community presence — making it easy for teams, companies, and collaborators to find talented developers.
            </p>
            <p className="text-purple-200 text-sm leading-relaxed">
              {c?.public_repos ? `With ${c.public_repos} public repositories, ${name} has been actively contributing to the developer community.` : `${name} has been actively building and contributing to open-source projects.`} {c?.followers ? `Their work has attracted ${c.followers.toLocaleString()} followers on GitHub, reflecting the quality and relevance of their contributions.` : ""} {c?.location ? `Based in ${c.location}, they are part of a vibrant local developer ecosystem.` : ""}
            </p>
          </section>

          {/* Open Source */}
          <section className="bg-white/5 border border-purple-800/30 rounded-2xl p-5">
            <h2 className="text-sm font-bold text-white mb-3">Open Source & Developer Ecosystem</h2>
            <p className="text-purple-200 text-sm leading-relaxed mb-3">
              Open source development has become the backbone of the modern software industry. Creators and developers who contribute to open-source projects — like {name} — play a vital role in advancing technology, enabling collaboration across borders, and building the shared infrastructure that powers millions of applications worldwide.
            </p>
            <p className="text-purple-200 text-sm leading-relaxed">
              Zoogel Creators is a discovery platform that surfaces talented developers, designers, and technologists from across India and the world. Whether you&apos;re a recruiter looking for engineering talent, a founder searching for co-founders, or simply a developer looking for collaborators on your next project, Zoogel makes it easy to find and connect with the right people through GitHub activity, skill signals, and contribution patterns.
            </p>
          </section>

          {/* Why Zoogel Creators */}
          <section className="bg-white/5 border border-purple-800/30 rounded-2xl p-5">
            <h2 className="text-sm font-bold text-white mb-3">Why Discover Developers on Zoogel?</h2>
            <ul className="space-y-2.5">
              {[
                "Zoogel aggregates real GitHub activity, repository quality, and community engagement to surface genuinely talented creators.",
                "Find developers by language, location, domain expertise, and open-source contribution history.",
                "Explore trending developers in specific technologies like React, Python, Rust, Go, and more through Zoogel's trend engine.",
                "Recruit or collaborate with verified creators who have proven track records of building quality software.",
                "Understand a developer's full profile — projects, followers, tools used, and areas of expertise — all in one place.",
                "Use Zoogel's AI-powered search to find the right developer profiles for your specific technical needs.",
              ].map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-purple-200">
                  <span className="text-pink-400 shrink-0 mt-0.5 font-bold">✦</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section className="bg-white/5 border border-purple-800/30 rounded-2xl p-5">
            <h2 className="text-sm font-bold text-white mb-4">Frequently Asked Questions about {name}</h2>
            <div className="space-y-4">
              {[
                {
                  q: `Who is ${name} (@${username})?`,
                  a: `${name} is a developer and creator with the GitHub handle @${username}. ${c?.bio || ""} ${c?.public_repos ? `They have published ${c.public_repos} public repositories` : "They contribute to open-source projects"} and ${c?.followers ? `have ${c.followers.toLocaleString()} followers` : "are part of the global developer community"} on GitHub.`,
                },
                {
                  q: `What does ${name} build?`,
                  a: `${name} works on ${c?.public_repos ? `${c.public_repos} public repositories` : "various open-source projects"}. ${c?.company ? `They are currently affiliated with ${c.company}.` : ""} You can explore their work on GitHub and discover the projects, tools, and libraries they have contributed to over their career as a developer.`,
                },
                {
                  q: `How can I collaborate with ${name}?`,
                  a: `The best way to connect with ${name} is through their GitHub profile at github.com/${username}. ${c?.blog ? `You can also visit their personal site at ${c.blog}.` : ""} Many open-source developers welcome contributions, issues, and discussions on their repositories — look for projects marked with "good first issue" or "help wanted".`,
                },
                {
                  q: `Is ${name} available for hire?`,
                  a: `Developer availability changes frequently. Visit ${name}&apos;s GitHub profile (@${username}) to check for any hiring signals in their bio or pinned repositories. You can also reach out directly through their listed contact details or social links. Zoogel Creators can also help you discover similar developers if ${name} is not currently available.`,
                },
              ].map(({ q, a }, i) => (
                <div key={i} className="border-b border-purple-800/20 last:border-0 pb-4 last:pb-0">
                  <p className="text-sm font-semibold text-white mb-1.5">{q}</p>
                  <p className="text-sm text-purple-200 leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Hashtags */}
          <section className="bg-white/5 border border-purple-800/30 rounded-2xl p-5">
            <h2 className="text-sm font-bold text-white mb-3">Topics & Tags</h2>
            <div className="flex flex-wrap gap-2">
              {hashtags.map(tag => (
                <Link key={tag} href={`/zsearch?q=${encodeURIComponent("#" + tag)}&type=creator`}
                  className="px-3 py-1 bg-purple-900/50 border border-purple-700 text-purple-300 text-xs rounded-full hover:bg-gradient-to-r hover:from-[#E91E63] hover:to-[#7B2FBE] hover:text-white hover:border-transparent transition-all">
                  #{tag}
                </Link>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-5">
          <div className="bg-gradient-to-br from-[#E91E63] to-[#7B2FBE] rounded-2xl p-5 text-white">
            <h3 className="text-sm font-bold mb-3">Creator Profile</h3>
            <div className="space-y-2 text-sm">
              {c?.company && <div className="flex justify-between"><span className="opacity-75">Company</span><span className="font-bold truncate ml-2">{c.company}</span></div>}
              {c?.blog && <div className="flex justify-between"><span className="opacity-75">Blog</span><a href={c.blog.startsWith("http") ? c.blog : "https://" + c.blog} target="_blank" rel="noreferrer" className="font-bold text-pink-200 hover:underline truncate ml-2">{c.blog.replace(/^https?:\/\//, "")}</a></div>}
              {c?.created_at && <div className="flex justify-between"><span className="opacity-75">Joined</span><span className="font-bold">{new Date(c.created_at).getFullYear()}</span></div>}
              {c?.type && <div className="flex justify-between"><span className="opacity-75">Type</span><span className="font-bold">{c.type}</span></div>}
            </div>
            <Link href={`/zsearch?q=${encodeURIComponent(username)}&type=creator`}
              className="mt-4 block text-center py-2 bg-white/20 rounded-xl text-xs font-medium hover:bg-white/30 transition-colors">
              Explore Work →
            </Link>
          </div>
          <div className="bg-white/5 border border-purple-800/30 rounded-2xl p-5">
            <h3 className="text-sm font-bold text-white mb-3">Discover More</h3>
            <div className="space-y-2">
              <Link href="/zcreators" className="flex items-center gap-2 p-2 rounded-xl hover:bg-purple-900/30 text-purple-300 text-xs">🎨 All Creators</Link>
              <Link href="/zsearch?q=developers&type=creator" className="flex items-center gap-2 p-2 rounded-xl hover:bg-purple-900/30 text-purple-300 text-xs">💻 Top Developers</Link>
              <Link href="/zdeveloper" className="flex items-center gap-2 p-2 rounded-xl hover:bg-purple-900/30 text-purple-300 text-xs">⚡ Developer Hub</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
