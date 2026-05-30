import { ExchangeService } from './exchange.service';
export declare class ExchangeController {
    private svc;
    constructor(svc: ExchangeService);
    getRates(base?: string): Promise<{
        base: any;
        lastUpdated: any;
        rates: any;
        source: string;
        error?: undefined;
    } | {
        error: string;
        base?: undefined;
        lastUpdated?: undefined;
        rates?: undefined;
        source?: undefined;
    }>;
    convert(from?: string, to?: string, amount?: number): Promise<{
        error: string;
        from?: undefined;
        to?: undefined;
        amount?: undefined;
        result?: undefined;
        rate?: undefined;
        source?: undefined;
    } | {
        from: string;
        to: string;
        amount: number;
        result: number;
        rate: any;
        source: string;
        error?: undefined;
    }>;
    market(): Promise<{
        lastUpdated: any;
        featured: {
            INR: any;
            EUR: any;
            GBP: any;
            JPY: any;
            CNY: any;
            AED: any;
            SGD: any;
            CAD: any;
        };
        source: string;
        error?: undefined;
    } | {
        error: string;
        lastUpdated?: undefined;
        featured?: undefined;
        source?: undefined;
    }>;
}
