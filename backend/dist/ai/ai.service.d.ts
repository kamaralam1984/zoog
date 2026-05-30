import { ConfigService } from '@nestjs/config';
export declare class AiService {
    private config;
    private readonly logger;
    private claude;
    private hasKey;
    constructor(config: ConfigService);
    private ask;
    chat(messages: {
        role: 'user' | 'assistant';
        content: string;
    }[], userMessage: string): Promise<{
        reply: any;
        demo: boolean;
    }>;
    chatSearch(query: string, searchResults: any[]): Promise<{
        query: string;
        answer: string;
        sources: any[];
        demo: boolean;
    }>;
    summarizeNews(articles: {
        title: string;
        description?: string;
        source?: string;
    }[]): Promise<{
        summary: string;
        articleCount: number;
        demo: boolean;
    }>;
    analyzeBusiness(business: any): Promise<{
        business: any;
        analysis: string;
        demo: boolean;
    }>;
    scoreStartup(startup: any): Promise<{
        startup: any;
        score: any;
        demo: boolean;
    }>;
    analyzeSeo(url: string, title: string, description: string, content: string): Promise<{
        url: string;
        seo: any;
        demo: boolean;
    }>;
    generateContent(type: string, topic: string, tone: string, length: string): Promise<{
        type: string;
        topic: string;
        tone: string;
        content: string;
        demo: boolean;
    }>;
    predictTrends(category: string, currentTrends: any[]): Promise<{
        category: string;
        predictions: any;
        demo: boolean;
    }>;
    buildKnowledgeGraph(text: string): Promise<{
        graph: any;
        demo: boolean;
    }>;
    runAgent(goal: string, context: string): Promise<{
        goal: string;
        output: any;
        demo: boolean;
    }>;
    translate(text: string, targetLang: string, sourceLang?: string): Promise<{
        original: string;
        translated: any;
        sourceLang: string;
        targetLang: string;
        provider: string;
        confidence: any;
        error?: undefined;
    } | {
        original: string;
        translated: string;
        error: string;
        sourceLang?: undefined;
        targetLang?: undefined;
        provider?: undefined;
        confidence?: undefined;
    }>;
    recommend(query: string, type?: 'business' | 'software' | 'startup'): Promise<{
        query: string;
        type: "business" | "software" | "startup";
        recommendations: any;
        source: string;
        demo: boolean;
        error?: undefined;
    } | {
        query: string;
        type: "business" | "software" | "startup";
        recommendations: any[];
        error: string;
        source?: undefined;
        demo?: undefined;
    }>;
    rankResults(query: string, results: any[]): Promise<any[]>;
    analyzePreferences(searchHistory: string[]): {
        topTopics: string[];
        searchCount: number;
        profile: string;
    };
    isKeyAvailable(): boolean;
}
