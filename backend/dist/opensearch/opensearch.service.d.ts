import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export declare class OpenSearchService implements OnModuleInit {
    private config;
    private readonly logger;
    private client;
    private connected;
    constructor(config: ConfigService);
    onModuleInit(): Promise<void>;
    private ensureIndices;
    indexDocument(index: string, id: string, body: Record<string, any>): Promise<import("@opensearch-project/opensearch/api").Index_Response>;
    search(index: string, query: string, size?: number): Promise<{
        hits: any[];
    }>;
    deleteDocument(index: string, id: string): Promise<import("@opensearch-project/opensearch/api").Delete_Response>;
    isConnected(): boolean;
}
