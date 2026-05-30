import { AiService } from './ai.service';
export declare class AiController {
    private svc;
    constructor(svc: AiService);
    status(): {
        online: boolean;
        available: boolean;
        providers: {
            openai: string;
            claude: string;
            primary: string;
        };
        assistant: string;
    };
    analyzeImage(body: {
        imageUrl: string;
        prompt?: string;
    }): Promise<{
        description: string;
        demo: boolean;
        model?: undefined;
    } | {
        description: string;
        demo: boolean;
        model: string;
    }>;
    chat(body: {
        messages?: any[];
        message: string;
    }): Promise<{
        reply: string;
        demo: boolean;
        model?: undefined;
    } | {
        reply: any;
        demo: boolean;
        model: string;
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
        model: string;
    }>;
    analyzeBusiness(body: any): Promise<{
        business: any;
        analysis: string;
        demo: boolean;
        model: string;
    }>;
    scoreStartup(body: any): Promise<{
        startup: any;
        score: any;
        demo: boolean;
        model: string;
    } | {
        startup: any;
        score: any;
        demo: boolean;
        model?: undefined;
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
        model: string;
    } | {
        url: string;
        seo: any;
        demo: boolean;
        model?: undefined;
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
        wordCount: number;
        demo: boolean;
        model: string;
    }>;
    predictTrends(body: {
        category: string;
        currentTrends: any[];
    }): Promise<{
        category: string;
        predictions: any;
        demo: boolean;
        model: string;
    } | {
        category: string;
        predictions: any;
        demo: boolean;
        model?: undefined;
    }>;
    knowledgeGraph(body: {
        text: string;
    }): Promise<{
        graph: any;
        demo: boolean;
        model: string;
    } | {
        graph: any;
        demo: boolean;
        model?: undefined;
    }>;
    agent(body: {
        goal: string;
        context?: string;
    }): Promise<{
        goal: string;
        output: any;
        demo: boolean;
        model: string;
    } | {
        goal: string;
        output: any;
        demo: boolean;
        model?: undefined;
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
