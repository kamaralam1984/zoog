import { KnowledgeService } from './knowledge.service';
export declare class KnowledgeController {
    private svc;
    constructor(svc: KnowledgeService);
    search(q: string, limit?: number): Promise<{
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
    getPanel(q: string): Promise<{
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
    getWikidata(q: string): Promise<{
        query: string;
        source: string;
        entities: any;
    }>;
}
