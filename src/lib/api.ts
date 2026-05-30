const BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  try {
    const res = await fetch(`${BASE}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options?.headers },
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    return res.json();
  } catch (e: any) {
    if (e?.message !== 'Failed to fetch') {
      console.warn(`API: ${path}`, e?.message);
    }
    throw e;
  }
}

/* ── Auth ── */
export const api = {
  auth: {
    register: (email: string, password: string, name: string) =>
      request("/auth/register", { method: "POST", body: JSON.stringify({ email, password, name }) }),
    login: (email: string, password: string) =>
      request("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
    me: (token: string) =>
      request("/auth/me", { headers: { Authorization: `Bearer ${token}` } }),
  },

  /* ── Search ── */
  search: {
    query: (q: string, type = "web", page = 1, limit = 10) =>
      request(`/search?q=${encodeURIComponent(q)}&type=${type}&page=${page}&limit=${limit}`),
    suggest: (q: string) =>
      request<string[]>(`/search/suggest?q=${encodeURIComponent(q)}`),
    universal: (q: string) =>
      request(`/search/universal?q=${encodeURIComponent(q)}`),
  },

  /* ── News ── */
  news: {
    getAll: (category?: string, page = 1, limit = 20) =>
      request(`/news${category ? `?category=${category}&page=${page}&limit=${limit}` : `?page=${page}&limit=${limit}`}`),
    trending: () => request("/news/trending"),
    topStories: (limit = 10) => request(`/news/top?limit=${limit}`),
    byCategory: (cat: string, page = 1) => request(`/news/category/${cat}?page=${page}`),
    technology: (page = 1) => request(`/news/technology?page=${page}`),
    business: (page = 1) => request(`/news/business?page=${page}`),
    startups: (page = 1) => request(`/news/startups?page=${page}`),
    india: (page = 1) => request(`/news/india?page=${page}`),
    world: (page = 1) => request(`/news/world?page=${page}`),
    sports: (page = 1) => request(`/news/sports?page=${page}`),
    science: (page = 1) => request(`/news/science?page=${page}`),
  },

  /* ── RSS (live news) ── */
  rss: {
    getAll: (category?: string) =>
      request(`/rss${category ? `?category=${encodeURIComponent(category)}` : ""}`),
    feeds: () => request("/rss/feeds"),
  },

  /* ── Business ── */
  business: {
    getAll: (page = 1, limit = 20, industry?: string, search?: string) => {
      const params = new URLSearchParams({ page: String(page), limit: String(limit) });
      if (industry) params.set("industry", industry);
      if (search) params.set("search", search);
      return request(`/business?${params}`);
    },
    search: (q: string, page = 1) =>
      request(`/business/search?q=${encodeURIComponent(q)}&page=${page}`),
    getOne: (id: string) => request(`/business/${id}`),
    analytics: () => request("/business/analytics"),
    rankings: (limit = 10) => request(`/business/rankings?limit=${limit}`),
    competitors: (id: string, limit = 5) => request(`/business/${id}/competitors?limit=${limit}`),
  },

  /* ── Startups ── */
  startups: {
    getAll: (page = 1, limit = 20, sector?: string, stage?: string) => {
      const params = new URLSearchParams({ page: String(page), limit: String(limit) });
      if (sector) params.set("sector", sector);
      if (stage) params.set("stage", stage);
      return request(`/startups?${params}`);
    },
    search: (q: string) => request(`/startups/search?q=${encodeURIComponent(q)}`),
  },

  /* ── Software ── */
  software: {
    getAll: (page = 1, limit = 20, category?: string, type?: string) => {
      const params = new URLSearchParams({ page: String(page), limit: String(limit) });
      if (category) params.set("category", category);
      if (type) params.set("type", type);
      return request(`/software?${params}`);
    },
    search: (q: string) => request(`/software/search?q=${encodeURIComponent(q)}`),
  },

  /* ── Jobs ── */
  jobs: {
    getAll: (page = 1, limit = 10, type?: string, domain?: string) => {
      const params = new URLSearchParams({ page: String(page), limit: String(limit) });
      if (type && type !== "All") params.set("type", type);
      if (domain && domain !== "All") params.set("domain", domain);
      return request(`/jobs?${params}`);
    },
    search: (q: string, page = 1) =>
      request(`/jobs/search?q=${encodeURIComponent(q)}&page=${page}`),
    getOne: (id: string) => request(`/jobs/${id}`),
    stats: () => request("/jobs/stats"),
    seed: () => request("/jobs/seed"),
  },

  /* ── Trends ── */
  trends: {
    get: (period = "today") => request(`/trends?period=${period}`, { next: { revalidate: 600 } }),
    byCategory: (cat: string) => request(`/trends/category/${cat}`),
    technology: () => request("/trends/technology"),
    startup: () => request("/trends/startup"),
    global: () => request("/trends/global"),
    india: () => request("/trends/india"),
    market: () => request("/trends/market"),
  },

  /* ── Knowledge (Wikipedia) ── */
  knowledge: {
    search: (q: string) => request(`/knowledge/search?q=${encodeURIComponent(q)}`),
    panel: (q: string) => request(`/knowledge/panel?q=${encodeURIComponent(q)}`),
    summary: (title: string) => request(`/knowledge/summary/${encodeURIComponent(title)}`),
  },

  /* ── Weather (Open-Meteo) ── */
  weather: {
    byCity: (city: string) => request(`/weather?city=${encodeURIComponent(city)}`),
    byCoords: (lat: number, lon: number) => request(`/weather/coords?lat=${lat}&lon=${lon}`),
  },

  /* ── NASA ── */
  nasa: {
    apod: () => request("/nasa/apod"),
    images: (q: string, page = 1) => request(`/nasa/images?q=${encodeURIComponent(q)}&page=${page}`),
    mars: (sol = 1000) => request(`/nasa/mars?sol=${sol}`),
    neo: () => request("/nasa/neo"),
  },

  /* ── GitHub ── */
  github: {
    repos: (q: string, sort = "stars", page = 1) =>
      request(`/github/repos?q=${encodeURIComponent(q)}&sort=${sort}&page=${page}`),
    trending: (language = "") => request(`/github/trending?language=${language}`),
    code: (q: string) => request(`/github/code?q=${encodeURIComponent(q)}`),
  },

  /* ── Exchange Rates ── */
  exchange: {
    rates: (base = "USD") => request(`/exchange?base=${base}`),
    convert: (from: string, to: string, amount: number) =>
      request(`/exchange/convert?from=${from}&to=${to}&amount=${amount}`),
    market: () => request("/exchange/market"),
  },

  /* ── Maps (OSM) ── */
  maps: {
    geocode: (q: string) => request(`/maps/geocode?q=${encodeURIComponent(q)}`),
    reverse: (lat: number, lon: number) => request(`/maps/reverse?lat=${lat}&lon=${lon}`),
    nearby: (lat: number, lon: number, type: string, radius = 1000) =>
      request(`/maps/nearby?lat=${lat}&lon=${lon}&type=${type}&radius=${radius}`),
  },

  /* ── Knowledge Graph ── */
  graph: {
    stats: () => request("/graph/stats"),
    search: (q: string, type?: string, limit = 20) =>
      request(`/graph/search?q=${encodeURIComponent(q)}${type ? `&type=${type}` : ""}&limit=${limit}`),
    byType: (type: string, page = 1) => request(`/graph/type/${type}?page=${page}`),
    node: (id: string) => request(`/graph/node/${id}`),
    addNode: (body: any) => request("/graph/node", { method: "POST", body: JSON.stringify(body) }),
    addEdge: (fromId: string, toId: string, relation: string, description?: string) =>
      request("/graph/edge", { method: "POST", body: JSON.stringify({ fromId, toId, relation, description }) }),
    rebuild: () => request("/graph/rebuild", { method: "POST" }),
  },

  /* ── Directory ── */
  directory: {
    search: (q: string, type = "all", page = 1, limit = 10) =>
      request(`/directory/search?q=${encodeURIComponent(q)}&type=${type}&page=${page}&limit=${limit}`),
    stats: () => request("/directory/stats"),
  },

  /* ── Discovery ── */
  discovery: {
    creators: (q: string, type = "all", page = 1) =>
      request(`/discovery/creators?q=${encodeURIComponent(q)}&type=${type}&page=${page}`),
    trendingCreators: (language = "") =>
      request(`/discovery/creators/trending?language=${language}`),
    agencies: (q: string, page = 1) =>
      request(`/discovery/agencies?q=${encodeURIComponent(q)}&page=${page}`),
    websites: (q: string, page = 1) =>
      request(`/discovery/websites?q=${encodeURIComponent(q)}&page=${page}`),
    products: (q: string, page = 1) =>
      request(`/discovery/products?q=${encodeURIComponent(q)}&page=${page}`),
    brands: (q: string, page = 1) =>
      request(`/discovery/brands?q=${encodeURIComponent(q)}&page=${page}`),
    local: (q: string, lat?: number, lon?: number, type = "business") =>
      request(`/discovery/local?q=${encodeURIComponent(q)}${lat ? `&lat=${lat}&lon=${lon}` : ""}&type=${type}`),
    marketplace: (q: string, page = 1) =>
      request(`/discovery/marketplace?q=${encodeURIComponent(q)}&page=${page}`),
  },

  /* ── AI — Golu ── */
  ai: {
    status: () => request("/ai/status"),
    chat: (messages: any[], message: string) =>
      request("/ai/chat", { method: "POST", body: JSON.stringify({ messages, message }), next: { revalidate: 0 } }),
    chatSearch: (query: string, results: any[]) =>
      request("/ai/chat-search", { method: "POST", body: JSON.stringify({ query, results }) }),
    summarize: (articles: any[]) =>
      request("/ai/summarize", { method: "POST", body: JSON.stringify({ articles }) }),
    analyzeBusiness: (business: any) =>
      request("/ai/analyze/business", { method: "POST", body: JSON.stringify(business) }),
    scoreStartup: (startup: any) =>
      request("/ai/score/startup", { method: "POST", body: JSON.stringify(startup) }),
    seo: (url: string, title: string, description: string, content: string) =>
      request("/ai/seo", { method: "POST", body: JSON.stringify({ url, title, description, content }) }),
    content: (type: string, topic: string, tone?: string, length?: string) =>
      request("/ai/content", { method: "POST", body: JSON.stringify({ type, topic, tone, length }) }),
    predictTrends: (category: string, currentTrends: any[]) =>
      request("/ai/predict/trends", { method: "POST", body: JSON.stringify({ category, currentTrends }) }),
    knowledgeGraph: (text: string) =>
      request("/ai/knowledge-graph", { method: "POST", body: JSON.stringify({ text }) }),
    agent: (goal: string, context?: string) =>
      request("/ai/agent", { method: "POST", body: JSON.stringify({ goal, context }) }),
    translate: (text: string, targetLang: string, sourceLang?: string) =>
      request("/ai/translate", { method: "POST", body: JSON.stringify({ text, targetLang, sourceLang }) }),
    recommend: (query: string, type?: string) =>
      request("/ai/recommend", { method: "POST", body: JSON.stringify({ query, type }) }),
    rank: (query: string, results: any[]) =>
      request("/ai/rank", { method: "POST", body: JSON.stringify({ query, results }) }),
    personalize: (history: string[]) =>
      request("/ai/personalize", { method: "POST", body: JSON.stringify({ history }) }),
  },
};

export default api;
