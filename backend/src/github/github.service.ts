import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GithubService {
  private readonly logger = new Logger(GithubService.name);
  private readonly BASE = 'https://api.github.com';
  private headers: Record<string, string>;

  constructor(private config: ConfigService) {
    const token = this.config.get('GITHUB_TOKEN', '');
    this.headers = {
      'Accept': 'application/vnd.github.v3+json',
      ...(token ? { Authorization: `token ${token}` } : {}),
    };
  }

  async searchRepos(query: string, sort = 'stars', page = 1, limit = 10) {
    try {
      const url = `${this.BASE}/search/repositories?q=${encodeURIComponent(query)}&sort=${sort}&per_page=${limit}&page=${page}`;
      const res = await fetch(url, { headers: this.headers });
      const data = await res.json() as any;
      return {
        query, sort, page, limit,
        total: data.total_count || 0,
        results: (data.items || []).map((r: any) => ({
          id: r.id,
          name: r.full_name,
          description: r.description,
          url: r.html_url,
          stars: r.stargazers_count,
          forks: r.forks_count,
          language: r.language,
          topics: r.topics,
          updatedAt: r.updated_at,
          openIssues: r.open_issues_count,
          license: r.license?.name,
        })),
        source: 'GitHub API (Free)',
      };
    } catch (e) {
      return { query, total: 0, results: [] };
    }
  }

  async getTrending(language = '', since = 'daily') {
    // GitHub doesn't have official trending API — using search as proxy
    const query = language ? `language:${language} created:>2025-01-01` : 'stars:>1000 created:>2025-01-01';
    return this.searchRepos(query, 'stars', 1, 10);
  }

  async getRepo(owner: string, repo: string) {
    try {
      const res = await fetch(`${this.BASE}/repos/${owner}/${repo}`, { headers: this.headers });
      const data = await res.json() as any;
      return {
        name: data.full_name,
        description: data.description,
        url: data.html_url,
        stars: data.stargazers_count,
        forks: data.forks_count,
        language: data.language,
        topics: data.topics,
        license: data.license?.name,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
        openIssues: data.open_issues_count,
        watchers: data.watchers_count,
        source: 'GitHub API',
      };
    } catch (e) {
      return { error: 'Repository not found' };
    }
  }

  async searchCode(query: string, page = 1) {
    try {
      const url = `${this.BASE}/search/code?q=${encodeURIComponent(query)}&per_page=10&page=${page}`;
      const res = await fetch(url, { headers: this.headers });
      const data = await res.json() as any;
      return {
        query, page,
        total: data.total_count || 0,
        results: (data.items || []).map((i: any) => ({
          name: i.name,
          path: i.path,
          repository: i.repository?.full_name,
          url: i.html_url,
          htmlUrl: i.html_url,
        })),
        source: 'GitHub Code Search',
      };
    } catch (e) {
      return { query, total: 0, results: [] };
    }
  }
}
