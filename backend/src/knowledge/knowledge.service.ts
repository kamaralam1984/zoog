import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class KnowledgeService {
  private readonly logger = new Logger(KnowledgeService.name);
  private readonly WIKI_API = 'https://en.wikipedia.org/api/rest_v1';
  private readonly WIKIDATA_API = 'https://www.wikidata.org/w/api.php';

  async search(query: string, limit = 5) {
    try {
      const url = `${this.WIKI_API}/page/search/page?q=${encodeURIComponent(query)}&limit=${limit}`;
      const res = await fetch(url);
      const data = await res.json() as any;
      return {
        query,
        source: 'Wikipedia',
        results: (data.pages || []).map((p: any) => ({
          id: p.id,
          title: p.title,
          excerpt: p.excerpt,
          description: p.description,
          thumbnail: p.thumbnail?.url || null,
          url: `https://en.wikipedia.org/wiki/${encodeURIComponent(p.title)}`,
        })),
      };
    } catch (e) {
      this.logger.error('Wikipedia search failed', e);
      return { query, source: 'Wikipedia', results: [] };
    }
  }

  async getSummary(title: string) {
    try {
      const url = `${this.WIKI_API}/page/summary/${encodeURIComponent(title)}`;
      const res = await fetch(url);
      const data = await res.json() as any;
      return {
        title: data.title,
        description: data.description,
        summary: data.extract,
        thumbnail: data.thumbnail?.source || null,
        url: data.content_urls?.desktop?.page || null,
        coordinates: data.coordinates || null,
        source: 'Wikipedia',
      };
    } catch (e) {
      return null;
    }
  }

  async getKnowledgePanel(query: string) {
    const [wikiResult, summary] = await Promise.allSettled([
      this.search(query, 1),
      this.getSummary(query),
    ]);
    const wiki = wikiResult.status === 'fulfilled' ? wikiResult.value : null;
    const sum = summary.status === 'fulfilled' ? summary.value : null;
    return {
      query,
      panel: sum || (wiki?.results?.[0] ? {
        title: wiki.results[0].title,
        description: wiki.results[0].description,
        summary: wiki.results[0].excerpt,
        thumbnail: wiki.results[0].thumbnail,
        url: wiki.results[0].url,
      } : null),
    };
  }

  async getWikidata(query: string) {
    try {
      const url = `${this.WIKIDATA_API}?action=wbsearchentities&search=${encodeURIComponent(query)}&language=en&format=json&limit=5&origin=*`;
      const res = await fetch(url);
      const data = await res.json() as any;
      return {
        query,
        source: 'Wikidata',
        entities: (data.search || []).map((e: any) => ({
          id: e.id,
          label: e.label,
          description: e.description,
          url: e.url,
        })),
      };
    } catch (e) {
      return { query, source: 'Wikidata', entities: [] };
    }
  }
}
