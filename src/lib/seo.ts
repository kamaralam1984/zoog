const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export function slugToName(slug: string) {
  return decodeURIComponent(slug).replace(/-/g, " ");
}

export function nameToSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function truncate(str: string, len = 160) {
  if (!str) return "";
  return str.length > len ? str.slice(0, len - 3) + "..." : str;
}

// Generate clean hashtags — max 8, no spam
export function generateHashtags(tags: string[]): string[] {
  return [...new Set(
    tags
      .filter(Boolean)
      .map(t => t.trim().replace(/\s+/g, ""))
      .filter(t => t.length > 2 && t.length < 25)
  )].slice(0, 8);
}

// Fetch helpers with ISR cache
export async function fetchBusiness(slug: string) {
  try {
    const q = slugToName(slug);
    const res = await fetch(`${API}/business/search?q=${encodeURIComponent(q)}&limit=1`, {
      next: { revalidate: 3600 },
    });
    const data = await res.json();
    return (data.data ?? data.results ?? [])[0] ?? null;
  } catch { return null; }
}

export async function fetchSoftware(slug: string) {
  try {
    const q = slugToName(slug);
    const res = await fetch(`${API}/software/search?q=${encodeURIComponent(q)}&page=1`, {
      next: { revalidate: 3600 },
    });
    const data = await res.json();
    return (data.data ?? data.results ?? [])[0] ?? null;
  } catch { return null; }
}

export async function fetchStartup(slug: string) {
  try {
    const q = slugToName(slug);
    const res = await fetch(`${API}/startups/search?q=${encodeURIComponent(q)}&limit=1`, {
      next: { revalidate: 3600 },
    });
    const data = await res.json();
    return (data.data ?? data.results ?? [])[0] ?? null;
  } catch { return null; }
}

export async function fetchRelatedBusinesses(industry: string, excludeId: string) {
  try {
    const res = await fetch(`${API}/business?industry=${encodeURIComponent(industry)}&limit=4`, {
      next: { revalidate: 3600 },
    });
    const data = await res.json();
    return (data.data ?? []).filter((b: any) => b.id !== excludeId).slice(0, 3);
  } catch { return []; }
}

export async function fetchRelatedStartups(sector: string, excludeId: string) {
  try {
    const res = await fetch(`${API}/startups?limit=5`, { next: { revalidate: 3600 } });
    const data = await res.json();
    return (data.data ?? []).filter((s: any) => s.id !== excludeId && s.sector === sector).slice(0, 3);
  } catch { return []; }
}

export async function fetchCategoryItems(category: string) {
  try {
    const [biz, soft, start] = await Promise.all([
      fetch(`${API}/business?industry=${encodeURIComponent(category)}&limit=6`, { next: { revalidate: 3600 } }).then(r => r.json()).catch(() => ({})),
      fetch(`${API}/software?category=${encodeURIComponent(category)}&limit=6`, { next: { revalidate: 3600 } }).then(r => r.json()).catch(() => ({})),
      fetch(`${API}/startups?sector=${encodeURIComponent(category)}&limit=6`, { next: { revalidate: 3600 } }).then(r => r.json()).catch(() => ({})),
    ]);
    return {
      businesses: biz.data ?? [],
      software: soft.data ?? [],
      startups: start.data ?? [],
    };
  } catch { return { businesses: [], software: [], startups: [] }; }
}

export async function fetchLocationData(city: string) {
  try {
    const name = slugToName(city);
    const [biz, jobs, start] = await Promise.all([
      fetch(`${API}/business/search?q=${encodeURIComponent(name)}&limit=6`, { next: { revalidate: 3600 } }).then(r => r.json()).catch(() => ({})),
      fetch(`${API}/jobs?location=${encodeURIComponent(name)}&limit=6`, { next: { revalidate: 3600 } }).then(r => r.json()).catch(() => ({})),
      fetch(`${API}/startups/search?q=${encodeURIComponent(name)}&limit=6`, { next: { revalidate: 3600 } }).then(r => r.json()).catch(() => ({})),
    ]);
    return {
      businesses: biz.data ?? biz.results ?? [],
      jobs: jobs.data ?? jobs.results ?? [],
      startups: start.data ?? start.results ?? [],
    };
  } catch { return { businesses: [], jobs: [], startups: [] }; }
}
