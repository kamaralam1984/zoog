import { BrainService } from './brain.service';
export declare class BrainController {
    private svc;
    constructor(svc: BrainService);
    status(): {
        running: boolean;
        lastRun: string;
        nextRun: string;
        lastReport: import("./brain.service").DailyReport;
    };
    run(): Promise<{
        count?: number;
    }>;
    news(): Promise<{
        count: number;
    }>;
    trends(): Promise<{
        count: any;
    }>;
    knowledge(): Promise<{
        count: number;
    }>;
    rankings(): Promise<{
        count: any;
    }>;
}
