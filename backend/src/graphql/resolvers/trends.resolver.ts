import { Resolver, Query, Args } from '@nestjs/graphql';
import { TrendType } from '../types/search.type';

@Resolver()
export class TrendsResolver {
  @Query(() => [TrendType], { description: 'Trending topics by period' })
  async trends(
    @Args('period', { defaultValue: 'today' }) period: string,
  ): Promise<TrendType[]> {
    const res = await fetch(`http://localhost:4000/api/v1/trends?period=${period}`);
    const data: any = await res.json();
    return data.trends || [];
  }
}
