import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ExchangeService } from './exchange.service';

@ApiTags('Exchange Rates')
@Controller('exchange')
export class ExchangeController {
  constructor(private svc: ExchangeService) {}

  @Get()
  @ApiOperation({ summary: 'Get exchange rates for a base currency' })
  getRates(@Query('base') base = 'USD') { return this.svc.getRates(base); }

  @Get('convert')
  @ApiOperation({ summary: 'Convert currency amount' })
  convert(@Query('from') from = 'USD', @Query('to') to = 'INR', @Query('amount') amount = 1) {
    return this.svc.convert(from, to, +amount);
  }

  @Get('market')
  @ApiOperation({ summary: 'Market overview - key currency pairs' })
  market() { return this.svc.getMarketOverview(); }
}
