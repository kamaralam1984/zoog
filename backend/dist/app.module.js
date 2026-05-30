"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const throttler_1 = require("@nestjs/throttler");
const cache_manager_1 = require("@nestjs/cache-manager");
const schedule_1 = require("@nestjs/schedule");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const search_module_1 = require("./search/search.module");
const business_module_1 = require("./business/business.module");
const startups_module_1 = require("./startups/startups.module");
const software_module_1 = require("./software/software.module");
const news_module_1 = require("./news/news.module");
const trends_module_1 = require("./trends/trends.module");
const rss_module_1 = require("./rss/rss.module");
const knowledge_module_1 = require("./knowledge/knowledge.module");
const weather_module_1 = require("./weather/weather.module");
const nasa_module_1 = require("./nasa/nasa.module");
const github_module_1 = require("./github/github.module");
const exchange_module_1 = require("./exchange/exchange.module");
const maps_module_1 = require("./maps/maps.module");
const jobs_module_1 = require("./jobs/jobs.module");
const queue_module_1 = require("./queues/queue.module");
const crawler_module_1 = require("./crawler/crawler.module");
const ai_module_1 = require("./ai/ai.module");
const brain_module_1 = require("./brain/brain.module");
const discovery_module_1 = require("./discovery/discovery.module");
const directory_module_1 = require("./directory/directory.module");
const graph_module_1 = require("./graph/graph.module");
const opensearch_module_1 = require("./opensearch/opensearch.module");
const qdrant_module_1 = require("./qdrant/qdrant.module");
const graphql_module_1 = require("./graphql/graphql.module");
const roles_guard_1 = require("./common/guards/roles.guard");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
            typeorm_1.TypeOrmModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    type: 'postgres',
                    host: config.get('DB_HOST', 'localhost'),
                    port: config.get('DB_PORT', 5440),
                    username: config.get('DB_USERNAME', 'zoogel'),
                    password: config.get('DB_PASSWORD', 'zoogel2025'),
                    database: config.get('DB_NAME', 'zoogel'),
                    autoLoadEntities: true,
                    synchronize: config.get('NODE_ENV') !== 'production',
                }),
            }),
            cache_manager_1.CacheModule.registerAsync({
                isGlobal: true,
                inject: [config_1.ConfigService],
                useFactory: () => ({ ttl: 300, max: 1000 }),
            }),
            throttler_1.ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),
            schedule_1.ScheduleModule.forRoot(),
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            search_module_1.SearchModule,
            business_module_1.BusinessModule,
            startups_module_1.StartupsModule,
            software_module_1.SoftwareModule,
            news_module_1.NewsModule,
            trends_module_1.TrendsModule,
            rss_module_1.RssModule,
            knowledge_module_1.KnowledgeModule,
            weather_module_1.WeatherModule,
            nasa_module_1.NasaModule,
            github_module_1.GithubModule,
            exchange_module_1.ExchangeModule,
            maps_module_1.MapsModule,
            jobs_module_1.JobsModule,
            queue_module_1.QueuesModule,
            crawler_module_1.CrawlerModule,
            ai_module_1.AiModule,
            brain_module_1.BrainModule,
            discovery_module_1.DiscoveryModule,
            directory_module_1.DirectoryModule,
            graph_module_1.GraphModule,
            opensearch_module_1.OpenSearchModule,
            qdrant_module_1.QdrantModule,
            graphql_module_1.ZoogelGraphQLModule,
        ],
        providers: [
            { provide: core_1.APP_GUARD, useClass: throttler_1.ThrottlerGuard },
            { provide: core_1.APP_GUARD, useClass: roles_guard_1.RolesGuard },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map