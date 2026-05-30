import { OnModuleInit } from '@nestjs/common';
import { Repository } from 'typeorm';
import { KnowledgeNode, NodeType } from './graph.entity';
import { KnowledgeEdge } from './graph-edge.entity';
export declare class GraphService implements OnModuleInit {
    private nodeRepo;
    private edgeRepo;
    private readonly logger;
    private readonly BASE;
    constructor(nodeRepo: Repository<KnowledgeNode>, edgeRepo: Repository<KnowledgeEdge>);
    onModuleInit(): Promise<void>;
    buildFromExistingData(): Promise<void>;
    private upsertIndustryNode;
    private upsertNode;
    private upsertEdge;
    search(query: string, type?: NodeType, limit?: number): Promise<{
        query: string;
        type: NodeType;
        total: number;
        nodes: KnowledgeNode[];
    }>;
    getNode(id: string): Promise<{
        node: KnowledgeNode;
        outEdges: KnowledgeEdge[];
        inEdges: KnowledgeEdge[];
        neighbors: KnowledgeNode[];
    }>;
    getByType(type: NodeType, page?: number, limit?: number): Promise<{
        type: NodeType;
        total: number;
        page: number;
        nodes: KnowledgeNode[];
    }>;
    getStats(): Promise<{
        totalNodes: number;
        totalEdges: number;
        byType: {
            [k: string]: number;
        };
    }>;
    addNode(name: string, type: NodeType, fields: Partial<KnowledgeNode>): Promise<KnowledgeNode>;
    addEdge(fromId: string, toId: string, relation: string, description?: string): Promise<KnowledgeEdge>;
    rebuildGraph(): Promise<void>;
}
