import { Controller, Post, Get, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CrawlerService } from './crawler.service';

@ApiTags('Crawler')
@Controller('crawler')
export class CrawlerController {
  constructor(private svc: CrawlerService) {}

  @Post('index')
  @ApiOperation({ summary: 'Submit a URL to crawl and index' })
  submitUrl(@Body() body: { url: string }) {
    return this.svc.submitUrl(body.url);
  }

  @Post('bulk')
  @ApiOperation({ summary: 'Submit multiple URLs to crawl' })
  submitBulk(@Body() body: { urls: string[] }) {
    return this.svc.submitBulk(body.urls);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Crawler stats — indexed, failed, queue status' })
  stats() {
    return this.svc.getStats();
  }
}
