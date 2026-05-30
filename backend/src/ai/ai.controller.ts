import { Controller, Post, Get, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AiService } from './ai.service';

@ApiTags('AI — Golu')
@Controller('ai')
export class AiController {
  constructor(private svc: AiService) {}

  @Get('status')
  @ApiOperation({ summary: 'AI service status' })
  status() { return { online: true, available: this.svc.isKeyAvailable(), providers: this.svc.getProviders(), assistant: 'Golu' }; }

  @Post('image-analysis')
  @ApiOperation({ summary: 'Analyze image with GPT-4o Vision' })
  analyzeImage(@Body() body: { imageUrl: string; prompt?: string }) {
    return this.svc.analyzeImage(body.imageUrl, body.prompt);
  }

  @Post('chat')
  @ApiOperation({ summary: 'Chat with Golu AI assistant' })
  chat(@Body() body: { messages?: any[]; message: string }) {
    return this.svc.chat(body.messages || [], body.message);
  }

  @Post('chat-search')
  @ApiOperation({ summary: 'AI-powered search synthesis' })
  chatSearch(@Body() body: { query: string; results: any[] }) {
    return this.svc.chatSearch(body.query, body.results);
  }

  @Post('summarize')
  @ApiOperation({ summary: 'Summarize news articles' })
  summarize(@Body() body: { articles: any[] }) {
    return this.svc.summarizeNews(body.articles);
  }

  @Post('analyze/business')
  @ApiOperation({ summary: 'AI business analysis' })
  analyzeBusiness(@Body() body: any) {
    return this.svc.analyzeBusiness(body);
  }

  @Post('score/startup')
  @ApiOperation({ summary: 'AI startup scoring (0-100)' })
  scoreStartup(@Body() body: any) {
    return this.svc.scoreStartup(body);
  }

  @Post('seo')
  @ApiOperation({ summary: 'AI SEO analysis' })
  seo(@Body() body: { url: string; title: string; description: string; content: string }) {
    return this.svc.analyzeSeo(body.url, body.title, body.description, body.content);
  }

  @Post('content')
  @ApiOperation({ summary: 'AI content generator' })
  content(@Body() body: { type: string; topic: string; tone?: string; length?: string }) {
    return this.svc.generateContent(body.type, body.topic, body.tone || 'professional', body.length || 'medium');
  }

  @Post('predict/trends')
  @ApiOperation({ summary: 'AI trend predictor' })
  predictTrends(@Body() body: { category: string; currentTrends: any[] }) {
    return this.svc.predictTrends(body.category, body.currentTrends);
  }

  @Post('knowledge-graph')
  @ApiOperation({ summary: 'Extract knowledge graph from text' })
  knowledgeGraph(@Body() body: { text: string }) {
    return this.svc.buildKnowledgeGraph(body.text);
  }

  @Post('agent')
  @ApiOperation({ summary: 'Run AI agent for a goal' })
  agent(@Body() body: { goal: string; context?: string }) {
    return this.svc.runAgent(body.goal, body.context || '');
  }

  @Post('translate')
  @ApiOperation({ summary: 'Real-time translation (MyMemory — free)' })
  translate(@Body() body: { text: string; targetLang: string; sourceLang?: string }) {
    return this.svc.translate(body.text, body.targetLang, body.sourceLang);
  }

  @Post('recommend')
  @ApiOperation({ summary: 'AI recommendation engine' })
  recommend(@Body() body: { query: string; type?: 'business' | 'software' | 'startup' }) {
    return this.svc.recommend(body.query, body.type);
  }

  @Post('rank')
  @ApiOperation({ summary: 'AI search ranking' })
  rank(@Body() body: { query: string; results: any[] }) {
    return this.svc.rankResults(body.query, body.results);
  }

  @Post('personalize')
  @ApiOperation({ summary: 'Analyze user search preferences' })
  personalize(@Body() body: { history: string[] }) {
    return this.svc.analyzePreferences(body.history);
  }
}
