import { Job } from 'bull';
export declare class NewsProcessor {
    private readonly logger;
    handleFetchRss(job: Job): Promise<void>;
    handleCategorize(job: Job): Promise<void>;
}
