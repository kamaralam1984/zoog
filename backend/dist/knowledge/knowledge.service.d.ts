export declare class KnowledgeService {
    private readonly logger;
    private readonly WIKI_API;
    private readonly WIKIDATA_API;
    search(query: string, limit?: number): Promise<{
        query: string;
        source: string;
        results: any;
    }>;
    getSummary(title: string): Promise<{
        title: any;
        description: any;
        summary: any;
        thumbnail: any;
        url: any;
        coordinates: any;
        source: string;
    }>;
    getKnowledgePanel(query: string): Promise<{
        query: string;
        panel: {
            title: any;
            description: any;
            summary: any;
            thumbnail: any;
            url: any;
            coordinates: any;
            source: string;
        } | {
            title: any;
            description: any;
            summary: any;
            thumbnail: any;
            url: any;
        };
    }>;
    getWikidata(query: string): Promise<{
        query: string;
        source: string;
        entities: any;
    }>;
}
