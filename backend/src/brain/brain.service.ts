import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

export interface DailyReport {
  date: string;
  tasks: { name: string; status: 'done' | 'failed'; count?: number; duration?: number }[];
  summary: { news: number; trends: number; events: number; knowledge: number; rankings: number };
  generatedAt: string;
}

@Injectable()
export class BrainService {
  private readonly logger = new Logger('DailyBrain');
  private lastReport: DailyReport | null = null;
  private running = false;

  constructor(
    @InjectQueue('news') private newsQueue: Queue,
    @InjectQueue('indexer') private indexerQueue: Queue,
    @InjectQueue('search') private searchQueue: Queue,
  ) {}

  // ── Master schedule: runs at 6 AM IST every day ──────────────────────────
  @Cron('0 30 0 * * *', { timeZone: 'Asia/Kolkata' })
  async runDailyPipeline() {
    if (this.running) { this.logger.warn('Pipeline already running, skipping'); return; }
    this.running = true;
    this.logger.log('🧠 Daily Brain Pipeline started');
    const tasks: DailyReport['tasks'] = [];
    const summary = { news: 0, trends: 0, events: 0, knowledge: 0, rankings: 0 };

    const run = async (name: string, fn: () => Promise<{ count?: number }>) => {
      const t = Date.now();
      try {
        const result = await fn();
        tasks.push({ name, status: 'done', count: result.count, duration: Date.now() - t });
        this.logger.log(`✅ ${name} (${result.count || 0} items, ${Date.now() - t}ms)`);
        return result;
      } catch (e: any) {
        tasks.push({ name, status: 'failed', duration: Date.now() - t });
        this.logger.error(`❌ ${name}: ${e.message}`);
        return { count: 0 };
      }
    };

    const [news] = await Promise.all([
      run('Daily News Collection', () => this.collectNews()),
      run('Daily Trend Analysis', () => this.analyzeTrends()),
    ]);
    summary.news = news.count || 0;

    const [global, india, events] = await Promise.all([
      run('Daily Global Events', () => this.collectGlobalEvents()),
      run('Daily India Events', () => this.collectIndiaEvents()),
      run('Daily Market Insights', () => this.fetchMarketInsights()),
    ]);
    summary.events = (global.count || 0) + (india.count || 0);

    const [knowledge, rankings] = await Promise.all([
      run('Daily Knowledge Updates', () => this.updateKnowledge()),
      run('Daily Rankings', () => this.updateRankings()),
      run('Daily Business Updates', () => this.discoverBusinessUpdates()),
      run('Daily Startup Discovery', () => this.discoverStartups()),
      run('Daily Software Discovery', () => this.discoverSoftware()),
    ]);
    summary.knowledge = knowledge.count || 0;
    summary.rankings = rankings.count || 0;

    await run('Daily Indexing', () => this.queueIndexingJobs());
    await run('Daily Category Updates', () => this.updateCategories());
    const report = await run('Daily Reports', () => this.generateReport(tasks, summary));

    this.lastReport = {
      date: new Date().toDateString(),
      tasks,
      summary,
      generatedAt: new Date().toISOString(),
    };
    this.running = false;
    this.logger.log(`🧠 Daily Brain complete. News: ${summary.news}, Events: ${summary.events}`);
    return report;
  }

  // ── 1. Daily News Collection ──────────────────────────────────────────────
  async collectNews() {
    const feeds = [
      'https://techcrunch.com/feed/',
      'https://www.theverge.com/rss/index.xml',
      'http://feeds.bbci.co.uk/news/technology/rss.xml',
      'https://inc42.com/feed/',
      'https://yourstory.com/feed',
      'https://economictimes.indiatimes.com/tech/rss.cms',
    ];
    for (const feedUrl of feeds) {
      await this.newsQueue.add('fetch-rss', { feedUrl }, { attempts: 2 });
    }
    return { count: feeds.length };
  }

  // ── 2. Daily Trend Analysis ──────────────────────────────────────────────
  async analyzeTrends() {
    try {
      const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=technology+startup+india&mode=artlist&maxrecords=25&format=json&sort=datesort`;
      const data: any = await fetch(url, { signal: AbortSignal.timeout(10000) }).then(r => r.json());
      const count = data.articles?.length || 0;
      // Queue for indexing
      if (count > 0) {
        await this.searchQueue.add('suggest', { query: 'daily-trends', count });
      }
      return { count };
    } catch { return { count: 0 }; }
  }

  // ── 3. Daily Global Events ───────────────────────────────────────────────
  async collectGlobalEvents() {
    try {
      const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=world+events+global&mode=artlist&maxrecords=20&format=json&sort=datesort`;
      const data: any = await fetch(url, { signal: AbortSignal.timeout(10000) }).then(r => r.json());
      return { count: data.articles?.length || 0 };
    } catch { return { count: 0 }; }
  }

  // ── 4. Daily India Events ────────────────────────────────────────────────
  async collectIndiaEvents() {
    try {
      const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=india+news+today&mode=artlist&maxrecords=20&format=json&sort=datesort`;
      const data: any = await fetch(url, { signal: AbortSignal.timeout(10000) }).then(r => r.json());
      return { count: data.articles?.length || 0 };
    } catch { return { count: 0 }; }
  }

  // ── 5. Daily Market Insights ─────────────────────────────────────────────
  async fetchMarketInsights() {
    try {
      const BASE = `http://localhost:${process.env.PORT || 4000}/api/v1`;
      await fetch(`${BASE}/exchange?base=USD`);
      await fetch(`${BASE}/exchange?base=INR`);
      return { count: 2 };
    } catch { return { count: 0 }; }
  }

  // ── 6. Daily Knowledge Updates ───────────────────────────────────────────
  async updateKnowledge() {
    const topics = ['Artificial intelligence', 'Indian startup ecosystem', 'Fintech India', 'Open source software', 'Machine learning'];
    for (const topic of topics) {
      await this.indexerQueue.add('crawl', { url: `https://en.wikipedia.org/wiki/${encodeURIComponent(topic)}` }, { attempts: 1 });
    }
    return { count: topics.length };
  }

  // ── 7. Daily Rankings ────────────────────────────────────────────────────
  async updateRankings() {
    try {
      const BASE = `http://localhost:${process.env.PORT || 4000}/api/v1`;
      const [biz, start] = await Promise.all([
        fetch(`${BASE}/business/rankings?limit=20`).then(r => r.json()),
        fetch(`${BASE}/startups?page=1&limit=20`).then(r => r.json()),
      ]);
      return { count: ((biz as any[]).length || 0) + ((start as any)?.data?.length || 0) };
    } catch { return { count: 0 }; }
  }

  // ── 8. Daily Business Updates ────────────────────────────────────────────
  async discoverBusinessUpdates() {
    try {
      const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=india+company+startup+funding&mode=artlist&maxrecords=10&format=json`;
      const data: any = await fetch(url, { signal: AbortSignal.timeout(8000) }).then(r => r.json());
      return { count: data.articles?.length || 0 };
    } catch { return { count: 0 }; }
  }

  // ── 9. Daily Startup Discovery ───────────────────────────────────────────
  async discoverStartups() {
    try {
      const res = await fetch(`http://localhost:${process.env.PORT || 4000}/api/v1/startups?page=1&limit=5`);
      const data: any = await res.json();
      return { count: data.total || 0 };
    } catch { return { count: 0 }; }
  }

  // ── 10. Daily Software Discovery ─────────────────────────────────────────
  async discoverSoftware() {
    try {
      const res = await fetch('https://api.github.com/search/repositories?q=stars:>1000+pushed:>2025-01-01&sort=stars&order=desc&per_page=10', {
        headers: { Accept: 'application/vnd.github.v3+json' },
      });
      const data: any = await res.json();
      return { count: data.items?.length || 0 };
    } catch { return { count: 0 }; }
  }

  // ── 11. Daily Indexing ───────────────────────────────────────────────────
  async queueIndexingJobs() {
    const urls = [
      'https://news.ycombinator.com',
      'https://techcrunch.com/startups',
      'https://en.wikipedia.org/wiki/Portal:Technology',
    ];
    for (const url of urls) {
      await this.indexerQueue.add('crawl', { url }, { attempts: 1, delay: 2000 });
    }
    return { count: urls.length };
  }

  // ── 12. Daily Category Updates ───────────────────────────────────────────
  async updateCategories() {
    const categories = ['technology', 'business', 'startups', 'finance', 'health'];
    for (const cat of categories) {
      await this.newsQueue.add('categorize', { category: cat, date: new Date().toISOString() }, { attempts: 1 });
    }
    return { count: categories.length };
  }

  // ── 13. Daily Learning Pipeline ──────────────────────────────────────────
  @Cron('0 0 2 * * *', { timeZone: 'Asia/Kolkata' })
  async runLearningPipeline() {
    this.logger.log('📚 Daily Learning pipeline started');
    try {
      const topics = await fetch('https://api.gdeltproject.org/api/v2/doc/doc?query=technology+AI+2025&mode=tonechart&format=json')
        .then(r => r.json() as any).catch(() => null);
      this.logger.log(`Learning pipeline: processed trends data`);
      return { count: 1 };
    } catch { return { count: 0 }; }
  }

  // ── 14. Daily Report Generator ───────────────────────────────────────────
  async generateReport(tasks: DailyReport['tasks'], summary: DailyReport['summary']) {
    const done = tasks.filter(t => t.status === 'done').length;
    const failed = tasks.filter(t => t.status === 'failed').length;
    this.logger.log(`📊 Daily Report: ${done} done, ${failed} failed | News: ${summary.news}, Events: ${summary.events}`);
    return { count: done };
  }

  // ── Manual triggers ───────────────────────────────────────────────────────
  async triggerPipeline() { return this.runDailyPipeline(); }
  getLastReport() { return this.lastReport; }
  isRunning() { return this.running; }

  getStatus() {
    return {
      running: this.running,
      lastRun: this.lastReport?.generatedAt || null,
      nextRun: '06:30 IST daily',
      lastReport: this.lastReport,
    };
  }
}
