import { Job } from 'bull';
export declare class EmailProcessor {
    private readonly logger;
    handleSend(job: Job): Promise<void>;
}
