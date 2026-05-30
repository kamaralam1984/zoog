import { GraphService } from './graph.service';
import { NodeType } from './graph.entity';
export declare class GraphController {
    private svc;
    constructor(svc: GraphService);
    stats(): Promise<{
        totalNodes: number;
        totalEdges: number;
        byType: {
            [k: string]: number;
        };
    }>;
    search(q: string, type?: NodeType, limit?: number): Promise<{
        query: string;
        type: NodeType;
        total: number;
        nodes: import("./graph.entity").KnowledgeNode[];
    }>;
    byType(type: NodeType, page?: number, limit?: number): Promise<{
        type: NodeType;
        total: number;
        page: number;
        nodes: import("./graph.entity").KnowledgeNode[];
    }>;
    node(id: string): Promise<{
        node: import("./graph.entity").KnowledgeNode;
        outEdges: import("./graph-edge.entity").KnowledgeEdge[];
        inEdges: import("./graph-edge.entity").KnowledgeEdge[];
        neighbors: import("./graph.entity").KnowledgeNode[];
    }>;
    addNode(body: {
        name: string;
        type: NodeType;
        description?: string;
        website?: string;
        location?: string;
        industry?: string;
    }): Promise<import("./graph.entity").KnowledgeNode>;
    addEdge(body: {
        fromId: string;
        toId: string;
        relation: string;
        description?: string;
    }): Promise<import("./graph-edge.entity").KnowledgeEdge>;
    rebuild(): Promise<void>;
}
