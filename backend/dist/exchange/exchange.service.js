"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var ExchangeService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExchangeService = void 0;
const common_1 = require("@nestjs/common");
let ExchangeService = ExchangeService_1 = class ExchangeService {
    constructor() {
        this.logger = new common_1.Logger(ExchangeService_1.name);
        this.BASE = 'https://open.er-api.com/v6/latest';
    }
    async getRates(base = 'USD') {
        try {
            const res = await fetch(`${this.BASE}/${base.toUpperCase()}`);
            const data = await res.json();
            return {
                base: data.base_code,
                lastUpdated: data.time_last_update_utc,
                rates: data.rates,
                source: 'ExchangeRate-API (Free)',
            };
        }
        catch (e) {
            this.logger.error('Exchange rate fetch failed');
            return { error: 'Exchange rate service unavailable' };
        }
    }
    async convert(from, to, amount) {
        try {
            const res = await fetch(`${this.BASE}/${from.toUpperCase()}`);
            const data = await res.json();
            const rate = data.rates?.[to.toUpperCase()];
            if (!rate)
                return { error: `Currency ${to} not found` };
            return {
                from: from.toUpperCase(),
                to: to.toUpperCase(),
                amount,
                result: +(amount * rate).toFixed(4),
                rate,
                source: 'ExchangeRate-API (Free)',
            };
        }
        catch (e) {
            return { error: 'Conversion failed' };
        }
    }
    async getMarketOverview() {
        try {
            const res = await fetch(`${this.BASE}/USD`);
            const data = await res.json();
            const rates = data.rates || {};
            return {
                lastUpdated: data.time_last_update_utc,
                featured: {
                    INR: rates.INR,
                    EUR: rates.EUR,
                    GBP: rates.GBP,
                    JPY: rates.JPY,
                    CNY: rates.CNY,
                    AED: rates.AED,
                    SGD: rates.SGD,
                    CAD: rates.CAD,
                },
                source: 'ExchangeRate-API (Free)',
            };
        }
        catch (e) {
            return { error: 'Market data unavailable' };
        }
    }
};
exports.ExchangeService = ExchangeService;
exports.ExchangeService = ExchangeService = ExchangeService_1 = __decorate([
    (0, common_1.Injectable)()
], ExchangeService);
//# sourceMappingURL=exchange.service.js.map