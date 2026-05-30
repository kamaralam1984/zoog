export declare class SearchResult {
    title: string;
    url: string;
    description: string;
    source: string;
    type: string;
}
export declare class SearchResponse {
    results: SearchResult[];
    total: number;
    query: string;
}
export declare class BusinessType {
    id: string;
    name: string;
    industry: string;
    location: string;
    description: string;
    website: string;
    rating: string;
    founded: number;
}
export declare class TrendType {
    rank: number;
    topic: string;
    category: string;
    searches: string;
    change: string;
}
