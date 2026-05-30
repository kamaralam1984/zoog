import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Anthropic from '@anthropic-ai/sdk';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private claude: Anthropic | null = null;
  private hasKey = false;

  constructor(private config: ConfigService) {
    const key = config.get('ANTHROPIC_API_KEY', '');
    if (key) {
      this.claude = new Anthropic({ apiKey: key });
      this.hasKey = true;
      this.logger.log('Claude AI connected');
    } else {
      this.logger.warn('ANTHROPIC_API_KEY not set — AI features in demo mode');
    }
  }

  private async ask(system: string, prompt: string, maxTokens = 1024): Promise<string> {
    if (!this.claude) return `[Demo Mode] Add ANTHROPIC_API_KEY to .env for real AI responses.\n\nPrompt was: ${prompt.slice(0, 100)}`;
    const msg = await this.claude.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: maxTokens,
      system,
      messages: [{ role: 'user', content: prompt }],
    });
    return (msg.content[0] as any).text;
  }

  // ── AI Assistant "Golu" ─────────────────────────────────────────────────
  async chat(messages: { role: 'user' | 'assistant'; content: string }[], userMessage: string) {
    const system = `You are Golu, Zoogel's friendly AI assistant. Zoogel is India's internet discovery platform — like Google but built for India. You help users search, discover businesses, startups, software, news, and trends. Be concise, helpful, and conversational. Always answer in the same language the user writes in.`;
    if (!this.claude) {
      return { reply: `Namaste! Main Golu hoon, Zoogel ka AI assistant. Abhi demo mode mein hoon. Asli jawab ke liye backend .env mein ANTHROPIC_API_KEY add karo!`, demo: true };
    }
    const msg = await this.claude.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system,
      messages: [
        ...messages.map(m => ({ role: m.role, content: m.content })),
        { role: 'user', content: userMessage },
      ],
    });
    return { reply: (msg.content[0] as any).text, demo: false };
  }

  // ── AI Chat Search ──────────────────────────────────────────────────────
  async chatSearch(query: string, searchResults: any[]) {
    const system = `You are Golu, Zoogel's AI search assistant. Synthesize search results into a helpful, concise answer. Include key facts, cite sources by their domain. Be direct and informative.`;
    const resultsText = searchResults.slice(0, 5).map((r, i) =>
      `[${i + 1}] ${r.title}\n${r.snippet}\nSource: ${r.domain || r.url}`
    ).join('\n\n');
    const answer = await this.ask(system, `Query: "${query}"\n\nSearch results:\n${resultsText}\n\nProvide a helpful summary answer based on these results.`, 512);
    return { query, answer, sources: searchResults.slice(0, 5), demo: !this.hasKey };
  }

  // ── AI News Summarizer ──────────────────────────────────────────────────
  async summarizeNews(articles: { title: string; description?: string; source?: string }[]) {
    const system = `You are a news summarizer. Create a brief, factual summary of the given news articles in 3-4 bullet points. Focus on key events and developments.`;
    const text = articles.slice(0, 8).map((a, i) => `${i + 1}. ${a.title}${a.description ? ': ' + a.description.slice(0, 150) : ''}`).join('\n');
    const summary = await this.ask(system, `Summarize these news articles:\n${text}`, 400);
    return { summary, articleCount: articles.length, demo: !this.hasKey };
  }

  // ── AI Business Analyzer ────────────────────────────────────────────────
  async analyzeBusiness(business: any) {
    const system = `You are a business intelligence analyst. Analyze the given company and provide insights on: strengths, market position, growth potential, and competitive advantages. Be concise (5-6 points).`;
    const prompt = `Company: ${business.name}\nIndustry: ${business.industry}\nLocation: ${business.location}\nFounded: ${business.founded}\nEmployees: ${business.employees}\nRating: ${business.rating}/5\nDescription: ${business.description}`;
    const analysis = await this.ask(system, prompt, 600);
    return { business: business.name, analysis, demo: !this.hasKey };
  }

  // ── AI Startup Scorer ───────────────────────────────────────────────────
  async scoreStartup(startup: any) {
    const system = `You are a startup investment analyst. Score the startup on: Team (0-25), Market (0-25), Product (0-25), Traction (0-25). Give a total score out of 100 with brief reasoning. Return JSON format: {"team":N,"market":N,"product":N,"traction":N,"total":N,"verdict":"string","risks":["..."],"strengths":["..."]}`;
    const prompt = `Startup: ${startup.name}\nSector: ${startup.sector}\nStage: ${startup.stage}\nFunding: ${startup.funding}\nFounded: ${startup.founded}\nTeam Size: ${startup.teamSize}\nDescription: ${startup.description}`;
    const raw = await this.ask(system, prompt, 500);
    try {
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      const score = jsonMatch ? JSON.parse(jsonMatch[0]) : { total: 0, verdict: raw };
      return { startup: startup.name, score, demo: !this.hasKey };
    } catch {
      return { startup: startup.name, score: { verdict: raw }, demo: !this.hasKey };
    }
  }

  // ── AI SEO Tools ────────────────────────────────────────────────────────
  async analyzeSeo(url: string, title: string, description: string, content: string) {
    const system = `You are an SEO expert. Analyze the given page and return JSON: {"score":N,"issues":["..."],"suggestions":["..."],"keywords":["..."],"readability":"Good|Fair|Poor","verdict":"string"}`;
    const prompt = `URL: ${url}\nTitle: ${title}\nMeta Description: ${description}\nContent preview: ${content.slice(0, 500)}`;
    const raw = await this.ask(system, prompt, 600);
    try {
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      return { url, seo: jsonMatch ? JSON.parse(jsonMatch[0]) : { verdict: raw }, demo: !this.hasKey };
    } catch {
      return { url, seo: { verdict: raw }, demo: !this.hasKey };
    }
  }

  // ── AI Content Generator ────────────────────────────────────────────────
  async generateContent(type: string, topic: string, tone: string, length: string) {
    const system = `You are a professional content writer specializing in tech, business, and startups. Write engaging, accurate content.`;
    const wordCount = length === 'short' ? 150 : length === 'medium' ? 400 : 800;
    const prompt = `Write a ${type} about "${topic}" in a ${tone} tone. Length: approximately ${wordCount} words.`;
    const content = await this.ask(system, prompt, Math.ceil(wordCount * 2));
    return { type, topic, tone, content, demo: !this.hasKey };
  }

  // ── AI Trend Predictor ──────────────────────────────────────────────────
  async predictTrends(category: string, currentTrends: any[]) {
    const system = `You are a market trends analyst. Based on current trending topics, predict what will be trending in the next 7-30 days. Return JSON: {"predictions":["topic1","topic2",...],"reasoning":"string","confidence":"High|Medium|Low"}`;
    const trendList = currentTrends.slice(0, 10).map(t => t.topic || t).join(', ');
    const raw = await this.ask(system, `Category: ${category}\nCurrent trends: ${trendList}\n\nPredict the next 5 trending topics.`, 400);
    try {
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      return { category, predictions: jsonMatch ? JSON.parse(jsonMatch[0]) : { reasoning: raw }, demo: !this.hasKey };
    } catch {
      return { category, predictions: { reasoning: raw }, demo: !this.hasKey };
    }
  }

  // ── AI Knowledge Graph Builder ──────────────────────────────────────────
  async buildKnowledgeGraph(text: string) {
    const system = `You are a knowledge graph builder. Extract entities and relationships from text. Return JSON: {"entities":[{"name":"...","type":"Person|Company|Product|Place|Technology"}],"relationships":[{"from":"...","relation":"...","to":"..."}]}`;
    const raw = await this.ask(system, `Extract entities and relationships from:\n${text.slice(0, 1000)}`, 600);
    try {
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      return { graph: jsonMatch ? JSON.parse(jsonMatch[0]) : {}, demo: !this.hasKey };
    } catch {
      return { graph: {}, demo: !this.hasKey };
    }
  }

  // ── AI Agent System ─────────────────────────────────────────────────────
  async runAgent(goal: string, context: string) {
    const system = `You are Golu Agent, an autonomous AI agent for Zoogel. Given a goal, plan and execute steps to achieve it. Available tools: search, summarize, analyze. Return JSON: {"steps":["step1","step2"],"result":"string","toolsUsed":["..."]}`;
    const raw = await this.ask(system, `Goal: ${goal}\nContext: ${context}`, 800);
    try {
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      return { goal, output: jsonMatch ? JSON.parse(jsonMatch[0]) : { result: raw }, demo: !this.hasKey };
    } catch {
      return { goal, output: { result: raw }, demo: !this.hasKey };
    }
  }

  // ── Real-time Translation (MyMemory API — free, no key) ─────────────────
  async translate(text: string, targetLang: string, sourceLang = 'en') {
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${targetLang}`;
      const data: any = await fetch(url, { signal: AbortSignal.timeout(6000) }).then(r => r.json());
      return {
        original: text, translated: data.responseData?.translatedText || text,
        sourceLang, targetLang, provider: 'MyMemory (Free)',
        confidence: data.responseData?.match || 0,
      };
    } catch {
      return { original: text, translated: text, error: 'Translation unavailable' };
    }
  }

  // ── AI Recommendation Engine (Qdrant similarity) ─────────────────────────
  async recommend(query: string, type: 'business' | 'software' | 'startup' = 'business') {
    const BASE = `http://localhost:${process.env.PORT || 4000}/api/v1`;
    try {
      const data: any = await fetch(`${BASE}/${type}/search?q=${encodeURIComponent(query)}&limit=5`).then(r => r.json());
      return { query, type, recommendations: data.data || [], source: 'Vector similarity (DB)', demo: !this.hasKey };
    } catch {
      return { query, type, recommendations: [], error: 'Recommendation engine unavailable' };
    }
  }

  // ── AI Search Ranking ───────────────────────────────────────────────────
  async rankResults(query: string, results: any[]) {
    if (!results.length) return results;
    // Score by keyword density + recency
    const q = query.toLowerCase().split(' ');
    return results.map(r => {
      const text = `${r.title} ${r.snippet || r.description || ''}`.toLowerCase();
      const density = q.reduce((s, w) => s + (text.includes(w) ? 1 : 0), 0) / q.length;
      const recency = r.time ? (Date.now() - new Date(r.time).getTime()) / (1000 * 3600 * 24 * 30) : 5;
      return { ...r, _score: density * 0.7 + (1 / (1 + recency)) * 0.3 };
    }).sort((a, b) => b._score - a._score);
  }

  // ── AI Personalization Engine ────────────────────────────────────────────
  analyzePreferences(searchHistory: string[]) {
    const freq: Record<string, number> = {};
    searchHistory.forEach(q => {
      q.toLowerCase().split(' ').forEach(w => {
        if (w.length > 3) freq[w] = (freq[w] || 0) + 1;
      });
    });
    const topTopics = Object.entries(freq).sort(([, a], [, b]) => b - a).slice(0, 10).map(([w]) => w);
    return { topTopics, searchCount: searchHistory.length, profile: topTopics.join(', ') };
  }

  isKeyAvailable() { return this.hasKey; }
}
