import { Controller, Get, Post } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { BrainService } from './brain.service';

@ApiTags('Daily Brain')
@Controller('brain')
export class BrainController {
  constructor(private svc: BrainService) {}

  @Get('status')
  @ApiOperation({ summary: 'Daily Brain status + last report' })
  status() { return this.svc.getStatus(); }

  @Post('run')
  @ApiOperation({ summary: 'Manually trigger the daily pipeline' })
  run() { return this.svc.triggerPipeline(); }

  @Post('news')
  @ApiOperation({ summary: 'Run news collection only' })
  news() { return this.svc.collectNews(); }

  @Post('trends')
  @ApiOperation({ summary: 'Run trend analysis only' })
  trends() { return this.svc.analyzeTrends(); }

  @Post('knowledge')
  @ApiOperation({ summary: 'Run knowledge updates only' })
  knowledge() { return this.svc.updateKnowledge(); }

  @Post('rankings')
  @ApiOperation({ summary: 'Recompute rankings' })
  rankings() { return this.svc.updateRankings(); }
}
