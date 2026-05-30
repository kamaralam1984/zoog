import { SearchResponse } from '../types/search.type';
export declare class SearchResolver {
    search(query: string, type: string, page: number, limit: number): Promise<SearchResponse>;
}
