import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { CacheModule } from '@nestjs/cache-manager';
import { ScheduleModule } from '@nestjs/schedule';

// Core modules
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';

// Search & Discovery
import { SearchModule } from './search/search.module';
import { BusinessModule } from './business/business.module';
import { StartupsModule } from './startups/startups.module';
import { SoftwareModule } from './software/software.module';

// Content
import { NewsModule } from './news/news.module';
import { TrendsModule } from './trends/trends.module';
import { RssModule } from './rss/rss.module';

// Free API integrations
import { KnowledgeModule } from './knowledge/knowledge.module';
import { WeatherModule } from './weather/weather.module';
import { NasaModule } from './nasa/nasa.module';
import { GithubModule } from './github/github.module';
import { ExchangeModule } from './exchange/exchange.module';
import { MapsModule } from './maps/maps.module';
import { JobsModule } from './jobs/jobs.module';

// Infrastructure
import { QueuesModule } from './queues/queue.module';
import { CrawlerModule } from './crawler/crawler.module';
import { AiModule } from './ai/ai.module';
import { BrainModule } from './brain/brain.module';
import { DiscoveryModule } from './discovery/discovery.module';
import { DirectoryModule } from './directory/directory.module';
import { GraphModule } from './graph/graph.module';
import { OpenSearchModule } from './opensearch/opensearch.module';
import { QdrantModule } from './qdrant/qdrant.module';
import { ZoogelGraphQLModule } from './graphql/graphql.module';
import { RolesGuard } from './common/guards/roles.guard';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST', 'localhost'),
        port: config.get<number>('DB_PORT', 5440),
        username: config.get('DB_USERNAME', 'zoogel'),
        password: config.get('DB_PASSWORD', 'zoogel2025'),
        database: config.get('DB_NAME', 'zoogel'),
        autoLoadEntities: true,
        synchronize: config.get('NODE_ENV') !== 'production',
      }),
    }),

    CacheModule.registerAsync({
      isGlobal: true,
      inject: [ConfigService],
      useFactory: () => ({ ttl: 300, max: 1000 }),
    }),

    // Rate limiting: 100 req/min per IP globally
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
    ScheduleModule.forRoot(),

    // Core
    AuthModule,
    UsersModule,

    // Search & Discovery
    SearchModule,
    BusinessModule,
    StartupsModule,
    SoftwareModule,

    // Content
    NewsModule,
    TrendsModule,
    RssModule,

    // Free API integrations
    KnowledgeModule,
    WeatherModule,
    NasaModule,
    GithubModule,
    ExchangeModule,
    MapsModule,
    JobsModule,

    // Infrastructure
    QueuesModule,
    CrawlerModule,
    AiModule,
    BrainModule,
    DiscoveryModule,
    DirectoryModule,
    GraphModule,
    OpenSearchModule,
    QdrantModule,
    ZoogelGraphQLModule,
  ],
  providers: [
    // Rate limiting applied globally
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    // RBAC applied globally (requires @Roles() decorator to restrict)
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule {}
