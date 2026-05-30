import { Resolver, Query, Args, Int } from '@nestjs/graphql';
import { SearchResponse } from '../types/search.type';

@Resolver()
export class SearchResolver {
  @Query(() => SearchResponse, { description: 'Universal search across all Zoogel data' })
  async search(
    @Args('query') query: string,
    @Args('type', { defaultValue: 'web' }) type: string,
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
  ): Promise<SearchResponse> {
    // Delegates to REST search service internally
    const BASE = `http://localhost:4000/api/v1`;
    const res = await fetch(`${BASE}/search?q=${encodeURIComponent(query)}&type=${type}&page=${page}&limit=${limit}`);
    const data: any = await res.json();
    return {
      query,
      total: data.total || 0,
      results: (data.results || []).map((r: any) => ({
        title: r.title || '',
        url: r.url || '',
        description: r.description || r.snippet || '',
        source: r.source || r.domain || '',
        type: r.type || type,
      })),
    };
  }
}
