import { ConfigService } from '@nestjs/config';
export declare class AiService {
    private config;
    private readonly logger;
    private claude;
    private openai;
    private hasOpenAI;
    private hasClaude;
    constructor(config: ConfigService);
    get hasKey(): boolean;
    private askGPT;
    private askClaude;
    private ask;
    chat(messages: {
        role: 'user' | 'assistant';
        content: string;
    }[], userMessage: string): Promise<{
        reply: string;
        demo: boolean;
        model?: undefined;
    } | {
        reply: any;
        demo: boolean;
        model: string;
    }>;
    chatStream(messages: {
        role: 'user' | 'assistant';
        content: string;
    }[], userMessage: string): AsyncGenerator<string, void, unknown>;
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
        model: string;
    }>;
    analyzeBusiness(business: any): Promise<{
        business: any;
        analysis: string;
        demo: boolean;
        model: string;
    }>;
    scoreStartup(startup: any): Promise<{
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
    analyzeSeo(url: string, title: string, description: string, content: string): Promise<{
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
    generateContent(type: string, topic: string, tone: string, length: string): Promise<{
        type: string;
        topic: string;
        tone: string;
        content: string;
        wordCount: number;
        demo: boolean;
        model: string;
    }>;
    predictTrends(category: string, currentTrends: any[]): Promise<{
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
    buildKnowledgeGraph(text: string): Promise<{
        graph: any;
        demo: boolean;
        model: string;
    } | {
        graph: any;
        demo: boolean;
        model?: undefined;
    }>;
    runAgent(goal: string, context: string): Promise<{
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
    analyzeImage(imageUrl: string, prompt?: string): Promise<{
        description: string;
        demo: boolean;
        model?: undefined;
    } | {
        description: string;
        demo: boolean;
        model: string;
    }>;
    getEmbedding(text: string): Promise<number[]>;
    private cosineSimilarity;
    rankResults(query: string, results: any[]): Promise<any[]>;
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
    analyzePreferences(searchHistory: string[]): {
        topTopics: string[];
        searchCount: number;
        profile: string;
    };
    personalize(history: string[], candidate: any[]): Promise<{
        personalized: any[];
        preferences: {
            topTopics: string[];
            searchCount: number;
            profile: string;
        };
        demo: boolean;
    }>;
    isKeyAvailable(): boolean;
    getProviders(): {
        openai: string;
        claude: string;
        primary: string;
    };
}
