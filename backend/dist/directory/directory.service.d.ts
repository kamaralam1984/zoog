export type DirectoryType = 'all' | 'companies' | 'startups' | 'software' | 'creators' | 'agencies' | 'brands' | 'products' | 'marketplace' | 'knowledge';
export declare class DirectoryService {
    private readonly logger;
    private readonly BASE;
    search(query: string, type?: DirectoryType, page?: number, limit?: number): Promise<{
        type: string;
        total: any;
        items: any;
    }>;
    private searchCompanies;
    private searchStartups;
    private searchSoftware;
    private searchCreators;
    private searchAgencies;
    private searchBrands;
    private searchProducts;
    private searchMarketplace;
    private searchKnowledge;
    private searchAll;
    getStats(): Promise<{
        companies: any;
        startups: any;
        software: any;
        categories: number;
        totalEntries: number;
    }>;
}
