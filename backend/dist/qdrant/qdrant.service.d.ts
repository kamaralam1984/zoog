import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export declare class QdrantService implements OnModuleInit {
    private config;
    private readonly logger;
    private client;
    private connected;
    constructor(config: ConfigService);
    onModuleInit(): Promise<void>;
    private ensureCollections;
    upsert(collection: string, id: number, vector: number[], payload: Record<string, any>): Promise<{
        operation_id?: number | null;
        status: import("@qdrant/js-client-rest/dist/types/openapi/generated_schema").components["schemas"]["UpdateStatus"];
    }>;
    search(collection: string, vector: number[], limit?: number): Promise<({
        id: string | number;
        score: number;
    } | {
        id: string | number;
        score: number;
    })[]>;
    deletePoint(collection: string, id: number): Promise<{
        operation_id?: number | null;
        status: import("@qdrant/js-client-rest/dist/types/openapi/generated_schema").components["schemas"]["UpdateStatus"];
    }>;
    isConnected(): boolean;
}
