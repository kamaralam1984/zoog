export type NodeType = 'company' | 'startup' | 'software' | 'person' | 'product' | 'service' | 'brand' | 'website' | 'location' | 'news' | 'industry' | 'creator';
export declare class KnowledgeNode {
    id: string;
    name: string;
    type: NodeType;
    description: string;
    website: string;
    location: string;
    industry: string;
    thumbnail: string;
    properties: Record<string, any>;
    connectionCount: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
