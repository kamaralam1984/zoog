import { Job } from 'bull';
export declare class SearchProcessor {
    private readonly logger;
    handleIndex(job: Job): Promise<void>;
    handleSuggest(job: Job): Promise<void>;
}
