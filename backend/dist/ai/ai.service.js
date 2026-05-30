"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AiService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const sdk_1 = require("@anthropic-ai/sdk");
const openai_1 = require("openai");
let AiService = AiService_1 = class AiService {
    constructor(config) {
        this.config = config;
        this.logger = new common_1.Logger(AiService_1.name);
        this.claude = null;
        this.openai = null;
        this.hasOpenAI = false;
        this.hasClaude = false;
        const openaiKey = config.get('OPENAI_API_KEY', '');
        if (openaiKey) {
            this.openai = new openai_1.default({ apiKey: openaiKey });
            this.hasOpenAI = true;
            this.logger.log('OpenAI GPT-4o connected ✅');
        }
        const claudeKey = config.get('ANTHROPIC_API_KEY', '');
        if (claudeKey) {
            this.claude = new sdk_1.default({ apiKey: claudeKey });
            this.hasClaude = true;
            this.logger.log('Claude AI connected ✅');
        }
        if (!this.hasOpenAI && !this.hasClaude) {
            this.logger.warn('No AI keys set — running in demo mode');
        }
    }
    get hasKey() { return this.hasOpenAI || this.hasClaude; }
    async askGPT(system, prompt, maxTokens = 1024, model = 'gpt-4o-mini') {
        if (this.openai) {
            const res = await this.openai.chat.completions.create({
                model,
                max_tokens: maxTokens,
                messages: [
                    { role: 'system', content: system },
                    { role: 'user', content: prompt },
                ],
                temperature: 0.7,
            });
            return res.choices[0]?.message?.content ?? '';
        }
        return this.askClaude(system, prompt, maxTokens);
    }
    async askClaude(system, prompt, maxTokens = 1024) {
        if (!this.claude)
            return `[Demo] Add OPENAI_API_KEY or ANTHROPIC_API_KEY to .env`;
        const msg = await this.claude.messages.create({
            model: 'claude-sonnet-4-6',
            max_tokens: maxTokens,
            system,
            messages: [{ role: 'user', content: prompt }],
        });
        return msg.content[0].text;
    }
    async ask(system, prompt, maxTokens = 1024) {
        return this.askGPT(system, prompt, maxTokens, 'gpt-4o-mini');
    }
    async chat(messages, userMessage) {
        const system = `You are Golu, Zoogel's friendly and intelligent AI assistant. Zoogel is India's internet discovery platform — like Google but built for India, covering search, business intelligence, startups, software, news, maps, jobs, research, and AI. You are powered by OpenAI GPT-4o. Be concise, helpful, and conversational. Always reply in the same language the user writes in (Hindi, English, Hinglish are all fine). You can help with: searching, summarising, translating, explaining, writing, coding, and general knowledge.`;
        if (!this.hasKey) {
            return { reply: `Namaste! Main Golu hoon, Zoogel ka AI assistant. Demo mode mein hoon. OPENAI_API_KEY ya ANTHROPIC_API_KEY add karo!`, demo: true };
        }
        if (this.openai) {
            const res = await this.openai.chat.completions.create({
                model: 'gpt-4o',
                max_tokens: 1024,
                messages: [
                    { role: 'system', content: system },
                    ...messages.map(m => ({ role: m.role, content: m.content })),
                    { role: 'user', content: userMessage },
                ],
                temperature: 0.8,
            });
            return { reply: res.choices[0]?.message?.content ?? '', demo: false, model: 'gpt-4o' };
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
        return { reply: msg.content[0].text, demo: false, model: 'claude-sonnet-4-6' };
    }
    async *chatStream(messages, userMessage) {
        if (!this.openai) {
            yield 'Streaming requires OpenAI API key.';
            return;
        }
        const system = `You are Golu, Zoogel's AI assistant. Be concise, helpful. Reply in user's language.`;
        const stream = this.openai.chat.completions.stream({
            model: 'gpt-4o',
            max_tokens: 1024,
            messages: [
                { role: 'system', content: system },
                ...messages.map(m => ({ role: m.role, content: m.content })),
                { role: 'user', content: userMessage },
            ],
        });
        for await (const chunk of stream) {
            const delta = chunk.choices[0]?.delta?.content;
            if (delta)
                yield delta;
        }
    }
    async chatSearch(query, searchResults) {
        const system = `You are Golu, Zoogel's AI search assistant powered by GPT-4o. Synthesize search results into a helpful, concise answer. Include key facts. Cite sources by domain name in parentheses. Be direct and informative. Reply in user's language.`;
        const resultsText = searchResults.slice(0, 5).map((r, i) => `[${i + 1}] ${r.title}\n${r.snippet}\nSource: ${r.domain || r.url}`).join('\n\n');
        const answer = await this.ask(system, `Query: "${query}"\n\nSearch results:\n${resultsText}\n\nProvide a helpful summary answer.`, 600);
        return { query, answer, sources: searchResults.slice(0, 5), demo: !this.hasKey };
    }
    async summarizeNews(articles) {
        const system = `You are a professional news summarizer. Create a brief, factual summary in 3-4 bullet points. Focus on key events. Start each bullet with •`;
        const text = articles.slice(0, 8).map((a, i) => `${i + 1}. ${a.title}${a.description ? ': ' + a.description.slice(0, 150) : ''}`).join('\n');
        const summary = await this.ask(system, `Summarize these news articles:\n${text}`, 400);
        return { summary, articleCount: articles.length, demo: !this.hasKey, model: 'gpt-4o-mini' };
    }
    async analyzeBusiness(business) {
        const system = `You are a senior business intelligence analyst. Analyze the company and provide 5-6 sharp insights covering: competitive strengths, market position, growth potential, risks, and opportunities. Be specific and data-driven. Format as numbered points.`;
        const prompt = `Company: ${business.name}\nIndustry: ${business.industry}\nLocation: ${business.location}\nFounded: ${business.founded}\nEmployees: ${business.employees}\nRating: ${business.rating}/5\nDescription: ${business.description}`;
        const analysis = await this.askGPT(system, prompt, 700, 'gpt-4o');
        return { business: business.name, analysis, demo: !this.hasKey, model: this.hasOpenAI ? 'gpt-4o' : 'claude' };
    }
    async scoreStartup(startup) {
        const system = `You are a top-tier startup investment analyst (ex-Sequoia, Accel). Score the startup on four dimensions (0-25 each). Return ONLY valid JSON: {"team":N,"market":N,"product":N,"traction":N,"total":N,"verdict":"one sentence verdict","risks":["risk1","risk2","risk3"],"strengths":["s1","s2","s3"],"recommendation":"Invest|Pass|Watch"}`;
        const prompt = `Startup: ${startup.name}\nSector: ${startup.sector}\nStage: ${startup.stage}\nFunding: ${startup.funding}\nFounded: ${startup.founded}\nTeam Size: ${startup.teamSize}\nDescription: ${startup.description}`;
        if (this.openai) {
            const res = await this.openai.chat.completions.create({
                model: 'gpt-4o',
                max_tokens: 600,
                messages: [{ role: 'system', content: system }, { role: 'user', content: prompt }],
                response_format: { type: 'json_object' },
                temperature: 0.3,
            });
            try {
                const score = JSON.parse(res.choices[0]?.message?.content ?? '{}');
                return { startup: startup.name, score, demo: false, model: 'gpt-4o' };
            }
            catch {
                return { startup: startup.name, score: {}, demo: false };
            }
        }
        const raw = await this.askClaude(system, prompt, 600);
        try {
            const jsonMatch = raw.match(/\{[\s\S]*\}/);
            return { startup: startup.name, score: jsonMatch ? JSON.parse(jsonMatch[0]) : { verdict: raw }, demo: !this.hasKey };
        }
        catch {
            return { startup: startup.name, score: { verdict: raw }, demo: !this.hasKey };
        }
    }
    async analyzeSeo(url, title, description, content) {
        const system = `You are an SEO expert. Return ONLY valid JSON: {"score":N,"issues":["..."],"suggestions":["..."],"keywords":["..."],"readability":"Good|Fair|Poor","titleScore":N,"descScore":N,"verdict":"string"}`;
        const prompt = `URL: ${url}\nTitle: ${title}\nMeta: ${description}\nContent: ${content.slice(0, 600)}`;
        if (this.openai) {
            const res = await this.openai.chat.completions.create({
                model: 'gpt-4o-mini',
                max_tokens: 600,
                messages: [{ role: 'system', content: system }, { role: 'user', content: prompt }],
                response_format: { type: 'json_object' },
                temperature: 0.2,
            });
            try {
                return { url, seo: JSON.parse(res.choices[0]?.message?.content ?? '{}'), demo: false, model: 'gpt-4o-mini' };
            }
            catch {
                return { url, seo: {}, demo: false };
            }
        }
        const raw = await this.askClaude(system, prompt, 600);
        try {
            const jsonMatch = raw.match(/\{[\s\S]*\}/);
            return { url, seo: jsonMatch ? JSON.parse(jsonMatch[0]) : { verdict: raw }, demo: !this.hasKey };
        }
        catch {
            return { url, seo: { verdict: raw }, demo: !this.hasKey };
        }
    }
    async generateContent(type, topic, tone, length) {
        const system = `You are a professional content writer specialising in tech, business, startups, and India's digital economy. Write engaging, accurate, SEO-friendly content with clear structure.`;
        const wordCount = length === 'short' ? 150 : length === 'medium' ? 400 : 800;
        const prompt = `Write a ${type} about "${topic}" in a ${tone} tone. Target length: ~${wordCount} words. Include a compelling headline, structured paragraphs, and a strong conclusion.`;
        const content = await this.askGPT(system, prompt, Math.ceil(wordCount * 2), 'gpt-4o');
        return { type, topic, tone, content, wordCount, demo: !this.hasKey, model: 'gpt-4o' };
    }
    async predictTrends(category, currentTrends) {
        const system = `You are a market trends analyst. Return ONLY valid JSON: {"predictions":["topic1","topic2","topic3","topic4","topic5"],"timeframe":"7-30 days","reasoning":"string","confidence":"High|Medium|Low","emergingTech":["tech1","tech2"]}`;
        const trendList = currentTrends.slice(0, 10).map(t => t.topic || t).join(', ');
        if (this.openai) {
            const res = await this.openai.chat.completions.create({
                model: 'gpt-4o-mini',
                max_tokens: 400,
                messages: [{ role: 'system', content: system }, { role: 'user', content: `Category: ${category}\nCurrent: ${trendList}\nPredict next 5 trending topics.` }],
                response_format: { type: 'json_object' },
                temperature: 0.6,
            });
            try {
                return { category, predictions: JSON.parse(res.choices[0]?.message?.content ?? '{}'), demo: false, model: 'gpt-4o-mini' };
            }
            catch {
                return { category, predictions: {}, demo: false };
            }
        }
        const raw = await this.askClaude(system, `Category: ${category}\nCurrent: ${trendList}`, 400);
        try {
            const jsonMatch = raw.match(/\{[\s\S]*\}/);
            return { category, predictions: jsonMatch ? JSON.parse(jsonMatch[0]) : { reasoning: raw }, demo: !this.hasKey };
        }
        catch {
            return { category, predictions: { reasoning: raw }, demo: !this.hasKey };
        }
    }
    async buildKnowledgeGraph(text) {
        const system = `You are a knowledge graph expert. Extract entities and relationships. Return ONLY valid JSON: {"entities":[{"name":"...","type":"Person|Company|Product|Place|Technology|Event","description":"..."}],"relationships":[{"from":"...","relation":"works_at|founded|builds|located_in|competes_with|invested_in","to":"..."}]}`;
        if (this.openai) {
            const res = await this.openai.chat.completions.create({
                model: 'gpt-4o-mini',
                max_tokens: 800,
                messages: [{ role: 'system', content: system }, { role: 'user', content: `Extract from:\n${text.slice(0, 1200)}` }],
                response_format: { type: 'json_object' },
                temperature: 0.1,
            });
            try {
                return { graph: JSON.parse(res.choices[0]?.message?.content ?? '{}'), demo: false, model: 'gpt-4o-mini' };
            }
            catch {
                return { graph: {}, demo: false };
            }
        }
        const raw = await this.askClaude(system, `Extract from:\n${text.slice(0, 1000)}`, 600);
        try {
            const jsonMatch = raw.match(/\{[\s\S]*\}/);
            return { graph: jsonMatch ? JSON.parse(jsonMatch[0]) : {}, demo: !this.hasKey };
        }
        catch {
            return { graph: {}, demo: !this.hasKey };
        }
    }
    async runAgent(goal, context) {
        const system = `You are Golu Agent, Zoogel's autonomous AI agent powered by GPT-4o. Plan and execute steps to achieve user goals. Return ONLY valid JSON: {"steps":["step1","step2","step3"],"result":"detailed result","toolsUsed":["search|summarize|analyze|translate"],"confidence":"High|Medium|Low","followUp":["suggestion1","suggestion2"]}`;
        if (this.openai) {
            const res = await this.openai.chat.completions.create({
                model: 'gpt-4o',
                max_tokens: 900,
                messages: [{ role: 'system', content: system }, { role: 'user', content: `Goal: ${goal}\nContext: ${context}` }],
                response_format: { type: 'json_object' },
                temperature: 0.4,
            });
            try {
                return { goal, output: JSON.parse(res.choices[0]?.message?.content ?? '{}'), demo: false, model: 'gpt-4o' };
            }
            catch {
                return { goal, output: {}, demo: false };
            }
        }
        const raw = await this.askClaude(system, `Goal: ${goal}\nContext: ${context}`, 800);
        try {
            const jsonMatch = raw.match(/\{[\s\S]*\}/);
            return { goal, output: jsonMatch ? JSON.parse(jsonMatch[0]) : { result: raw }, demo: !this.hasKey };
        }
        catch {
            return { goal, output: { result: raw }, demo: !this.hasKey };
        }
    }
    async analyzeImage(imageUrl, prompt = 'Describe this image in detail. Identify any products, logos, people, or text visible.') {
        if (!this.openai)
            return { description: 'Image analysis requires OpenAI API key', demo: true };
        const res = await this.openai.chat.completions.create({
            model: 'gpt-4o',
            max_tokens: 500,
            messages: [{
                    role: 'user',
                    content: [
                        { type: 'image_url', image_url: { url: imageUrl } },
                        { type: 'text', text: prompt },
                    ],
                }],
        });
        return { description: res.choices[0]?.message?.content ?? '', demo: false, model: 'gpt-4o-vision' };
    }
    async getEmbedding(text) {
        if (!this.openai)
            return [];
        const res = await this.openai.embeddings.create({
            model: 'text-embedding-3-small',
            input: text.slice(0, 2000),
        });
        return res.data[0]?.embedding ?? [];
    }
    cosineSimilarity(a, b) {
        if (!a.length || !b.length)
            return 0;
        const dot = a.reduce((s, v, i) => s + v * (b[i] ?? 0), 0);
        const magA = Math.sqrt(a.reduce((s, v) => s + v * v, 0));
        const magB = Math.sqrt(b.reduce((s, v) => s + v * v, 0));
        return magA && magB ? dot / (magA * magB) : 0;
    }
    async rankResults(query, results) {
        if (!results.length)
            return results;
        const q = query.toLowerCase().split(' ');
        const scored = results.map(r => {
            const text = `${r.title} ${r.snippet || r.description || ''}`.toLowerCase();
            const density = q.reduce((s, w) => s + (text.includes(w) ? 1 : 0), 0) / Math.max(q.length, 1);
            const recency = r.time ? (Date.now() - new Date(r.time).getTime()) / (1000 * 3600 * 24 * 30) : 5;
            return { ...r, _score: density * 0.7 + (1 / (1 + recency)) * 0.3 };
        });
        return scored.sort((a, b) => b._score - a._score);
    }
    async translate(text, targetLang, sourceLang = 'en') {
        if (this.openai && text.length < 500) {
            const res = await this.openai.chat.completions.create({
                model: 'gpt-4o-mini',
                max_tokens: 300,
                messages: [{
                        role: 'user',
                        content: `Translate the following text from ${sourceLang} to ${targetLang}. Return ONLY the translated text, nothing else:\n\n${text}`,
                    }],
                temperature: 0.1,
            });
            const translated = res.choices[0]?.message?.content?.trim() ?? text;
            return { original: text, translated, sourceLang, targetLang, provider: 'OpenAI GPT-4o-mini', confidence: 1 };
        }
        try {
            const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${targetLang}`;
            const data = await fetch(url, { signal: AbortSignal.timeout(6000) }).then(r => r.json());
            return {
                original: text, translated: data.responseData?.translatedText || text,
                sourceLang, targetLang, provider: 'MyMemory (Free)',
                confidence: data.responseData?.match || 0,
            };
        }
        catch {
            return { original: text, translated: text, error: 'Translation unavailable' };
        }
    }
    async recommend(query, type = 'business') {
        const BASE = `http://localhost:${process.env.PORT || 4000}/api/v1`;
        try {
            const data = await fetch(`${BASE}/${type}/search?q=${encodeURIComponent(query)}&limit=5`).then(r => r.json());
            return { query, type, recommendations: data.data || [], source: 'DB similarity', demo: !this.hasKey };
        }
        catch {
            return { query, type, recommendations: [], error: 'Recommendation engine unavailable' };
        }
    }
    analyzePreferences(searchHistory) {
        const freq = {};
        searchHistory.forEach(q => {
            q.toLowerCase().split(' ').forEach(w => {
                if (w.length > 3)
                    freq[w] = (freq[w] || 0) + 1;
            });
        });
        const topTopics = Object.entries(freq).sort(([, a], [, b]) => b - a).slice(0, 10).map(([w]) => w);
        return { topTopics, searchCount: searchHistory.length, profile: topTopics.join(', ') };
    }
    async personalize(history, candidate) {
        const prefs = this.analyzePreferences(history);
        return { personalized: candidate.slice(0, 10), preferences: prefs, demo: !this.hasKey };
    }
    isKeyAvailable() { return this.hasKey; }
    getProviders() {
        return {
            openai: this.hasOpenAI ? 'gpt-4o + gpt-4o-mini + text-embedding-3-small' : null,
            claude: this.hasClaude ? 'claude-sonnet-4-6' : null,
            primary: this.hasOpenAI ? 'OpenAI' : this.hasClaude ? 'Claude' : 'Demo',
        };
    }
};
exports.AiService = AiService;
exports.AiService = AiService = AiService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], AiService);
//# sourceMappingURL=ai.service.js.map