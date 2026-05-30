import { TrendType } from '../types/search.type';
export declare class TrendsResolver {
    trends(period: string): Promise<TrendType[]>;
}
