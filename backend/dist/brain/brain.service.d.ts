import { Queue } from 'bull';
export interface DailyReport {
    date: string;
    tasks: {
        name: string;
        status: 'done' | 'failed';
        count?: number;
        duration?: number;
    }[];
    summary: {
        news: number;
        trends: number;
        events: number;
        knowledge: number;
        rankings: number;
    };
    generatedAt: string;
}
export declare class BrainService {
    private newsQueue;
    private indexerQueue;
    private searchQueue;
    private readonly logger;
    private lastReport;
    private running;
    constructor(newsQueue: Queue, indexerQueue: Queue, searchQueue: Queue);
    runDailyPipeline(): Promise<{
        count?: number;
    }>;
    collectNews(): Promise<{
        count: number;
    }>;
    analyzeTrends(): Promise<{
        count: any;
    }>;
    collectGlobalEvents(): Promise<{
        count: any;
    }>;
    collectIndiaEvents(): Promise<{
        count: any;
    }>;
    fetchMarketInsights(): Promise<{
        count: number;
    }>;
    updateKnowledge(): Promise<{
        count: number;
    }>;
    updateRankings(): Promise<{
        count: any;
    }>;
    discoverBusinessUpdates(): Promise<{
        count: any;
    }>;
    discoverStartups(): Promise<{
        count: any;
    }>;
    discoverSoftware(): Promise<{
        count: any;
    }>;
    queueIndexingJobs(): Promise<{
        count: number;
    }>;
    updateCategories(): Promise<{
        count: number;
    }>;
    runLearningPipeline(): Promise<{
        count: number;
    }>;
    generateReport(tasks: DailyReport['tasks'], summary: DailyReport['summary']): Promise<{
        count: number;
    }>;
    triggerPipeline(): Promise<{
        count?: number;
    }>;
    getLastReport(): DailyReport;
    isRunning(): boolean;
    getStatus(): {
        running: boolean;
        lastRun: string;
        nextRun: string;
        lastReport: DailyReport;
    };
}
