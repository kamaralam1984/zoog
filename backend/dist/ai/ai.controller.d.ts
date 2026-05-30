import { AiService } from './ai.service';
export declare class AiController {
    private svc;
    constructor(svc: AiService);
    status(): {
        online: boolean;
        claudeAvailable: boolean;
        model: string;
        assistant: string;
    };
    chat(body: {
        messages?: any[];
        message: string;
    }): Promise<{
        reply: any;
        demo: boolean;
    }>;
    chatSearch(body: {
        query: string;
        results: any[];
    }): Promise<{
        query: string;
        answer: string;
        sources: any[];
        demo: boolean;
    }>;
    summarize(body: {
        articles: any[];
    }): Promise<{
        summary: string;
        articleCount: number;
        demo: boolean;
    }>;
    analyzeBusiness(body: any): Promise<{
        business: any;
        analysis: string;
        demo: boolean;
    }>;
    scoreStartup(body: any): Promise<{
        startup: any;
        score: any;
        demo: boolean;
    }>;
    seo(body: {
        url: string;
        title: string;
        description: string;
        content: string;
    }): Promise<{
        url: string;
        seo: any;
        demo: boolean;
    }>;
    content(body: {
        type: string;
        topic: string;
        tone?: string;
        length?: string;
    }): Promise<{
        type: string;
        topic: string;
        tone: string;
        content: string;
        demo: boolean;
    }>;
    predictTrends(body: {
        category: string;
        currentTrends: any[];
    }): Promise<{
        category: string;
        predictions: any;
        demo: boolean;
    }>;
    knowledgeGraph(body: {
        text: string;
    }): Promise<{
        graph: any;
        demo: boolean;
    }>;
    agent(body: {
        goal: string;
        context?: string;
    }): Promise<{
        goal: string;
        output: any;
        demo: boolean;
    }>;
    translate(body: {
        text: string;
        targetLang: string;
        sourceLang?: string;
    }): Promise<{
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
    recommend(body: {
        query: string;
        type?: 'business' | 'software' | 'startup';
    }): Promise<{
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
    rank(body: {
        query: string;
        results: any[];
    }): Promise<any[]>;
    personalize(body: {
        history: string[];
    }): {
        topTopics: string[];
        searchCount: number;
        profile: string;
    };
}
