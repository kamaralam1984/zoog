"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueuesModule = void 0;
const common_1 = require("@nestjs/common");
const bull_1 = require("@nestjs/bull");
const config_1 = require("@nestjs/config");
const search_processor_1 = require("./processors/search.processor");
const news_processor_1 = require("./processors/news.processor");
const email_processor_1 = require("./processors/email.processor");
const index_processor_1 = require("./processors/index.processor");
const crawler_module_1 = require("../crawler/crawler.module");
let QueuesModule = class QueuesModule {
};
exports.QueuesModule = QueuesModule;
exports.QueuesModule = QueuesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            bull_1.BullModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    redis: {
                        host: config.get('REDIS_HOST', 'localhost'),
                        port: config.get('REDIS_PORT', 6390),
                        password: config.get('REDIS_PASSWORD', 'zoogel@redis2025'),
                    },
                }),
            }),
            bull_1.BullModule.registerQueue({ name: 'search' }, { name: 'news' }, { name: 'email' }, { name: 'indexer' }),
            (0, common_1.forwardRef)(() => crawler_module_1.CrawlerModule),
        ],
        providers: [search_processor_1.SearchProcessor, news_processor_1.NewsProcessor, email_processor_1.EmailProcessor, index_processor_1.IndexProcessor],
        exports: [bull_1.BullModule],
    })
], QueuesModule);
//# sourceMappingURL=queue.module.js.map