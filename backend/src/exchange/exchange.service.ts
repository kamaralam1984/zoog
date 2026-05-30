import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class ExchangeService {
  private readonly logger = new Logger(ExchangeService.name);
  private readonly BASE = 'https://open.er-api.com/v6/latest';

  async getRates(base = 'USD') {
    try {
      const res = await fetch(`${this.BASE}/${base.toUpperCase()}`);
      const data = await res.json() as any;
      return {
        base: data.base_code,
        lastUpdated: data.time_last_update_utc,
        rates: data.rates,
        source: 'ExchangeRate-API (Free)',
      };
    } catch (e) {
      this.logger.error('Exchange rate fetch failed');
      return { error: 'Exchange rate service unavailable' };
    }
  }

  async convert(from: string, to: string, amount: number) {
    try {
      const res = await fetch(`${this.BASE}/${from.toUpperCase()}`);
      const data = await res.json() as any;
      const rate = data.rates?.[to.toUpperCase()];
      if (!rate) return { error: `Currency ${to} not found` };
      return {
        from: from.toUpperCase(),
        to: to.toUpperCase(),
        amount,
        result: +(amount * rate).toFixed(4),
        rate,
        source: 'ExchangeRate-API (Free)',
      };
    } catch (e) {
      return { error: 'Conversion failed' };
    }
  }

  async getMarketOverview() {
    try {
      const res = await fetch(`${this.BASE}/USD`);
      const data = await res.json() as any;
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
    } catch (e) {
      return { error: 'Market data unavailable' };
    }
  }
}
