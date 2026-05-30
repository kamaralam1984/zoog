import { Resolver, Query, Args, Int } from '@nestjs/graphql';
import { BusinessType } from '../types/search.type';

@Resolver()
export class BusinessResolver {
  @Query(() => [BusinessType], { description: 'List businesses with optional industry filter' })
  async businesses(
    @Args('industry', { nullable: true }) industry?: string,
    @Args('page', { type: () => Int, defaultValue: 1 }) page: number = 1,
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number = 10,
  ): Promise<BusinessType[]> {
    const BASE = `http://localhost:4000/api/v1`;
    const params = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (industry) params.set('industry', industry);
    const res = await fetch(`${BASE}/business?${params}`);
    const data: any = await res.json();
    return data.data || [];
  }

  @Query(() => [BusinessType], { description: 'Top businesses by rating' })
  async topBusinesses(
    @Args('limit', { type: () => Int, defaultValue: 5 }) limit: number = 5,
  ): Promise<BusinessType[]> {
    const res = await fetch(`http://localhost:4000/api/v1/business/rankings?limit=${limit}`);
    const data: any = await res.json();
    return Array.isArray(data) ? data : [];
  }
}
