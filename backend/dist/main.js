"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
const audit_interceptor_1 = require("./common/interceptors/audit.interceptor");
const helmet_1 = require("helmet");
const compression = require("compression");
const morgan = require("morgan");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, { logger: ['error', 'warn', 'log'] });
    const logger = new common_1.Logger('Bootstrap');
    app.use((0, helmet_1.default)({ crossOriginEmbedderPolicy: false }));
    app.use(compression());
    app.use(morgan('combined'));
    app.enableCors({
        origin: process.env.FRONTEND_URL || 'http://localhost:3001',
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    });
    app.setGlobalPrefix('api/v1');
    app.useGlobalInterceptors(new audit_interceptor_1.AuditInterceptor());
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Zoogel API')
        .setDescription('The Complete Internet Discovery Ecosystem API')
        .setVersion('1.0')
        .addBearerAuth()
        .addTag('Auth', 'Authentication endpoints')
        .addTag('Search', 'Search endpoints')
        .addTag('News', 'News aggregation endpoints')
        .addTag('Business', 'Business directory endpoints')
        .addTag('Startups', 'Startup discovery endpoints')
        .addTag('Trends', 'Trending topics endpoints')
        .addTag('Users', 'User management endpoints')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    const port = process.env.PORT || 4000;
    await app.listen(port);
    logger.log(`🚀 Zoogel API running at http://localhost:${port}/api/v1`);
    logger.log(`📚 Swagger docs at http://localhost:${port}/api/docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map