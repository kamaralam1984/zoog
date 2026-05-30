"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DiscoveryController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const discovery_service_1 = require("./discovery.service");
let DiscoveryController = class DiscoveryController {
    constructor(svc) {
        this.svc = svc;
    }
    creators(q = 'developer', type = 'all', page = 1) {
        return this.svc.discoverCreators(q, type, +page);
    }
    trendingCreators(lang = '') { return this.svc.getTrendingCreators(lang); }
    agencies(q = 'digital agency', page = 1) {
        return this.svc.discoverAgencies(q, +page);
    }
    websites(q, page = 1) {
        return this.svc.discoverWebsites(q, +page);
    }
    products(q = 'organic', page = 1) {
        return this.svc.discoverProducts(q, +page);
    }
    brands(q, page = 1) {
        return this.svc.discoverBrands(q, +page);
    }
    local(q, lat, lon, type = 'business') {
        return this.svc.discoverLocal(q, lat ? +lat : undefined, lon ? +lon : undefined, type);
    }
    marketplace(q = 'marketplace', page = 1) {
        return this.svc.discoverMarketplace(q, +page);
    }
};
exports.DiscoveryController = DiscoveryController;
__decorate([
    (0, common_1.Get)('creators'),
    (0, swagger_1.ApiOperation)({ summary: 'Discover creators (GitHub users/orgs)' }),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('type')),
    __param(2, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], DiscoveryController.prototype, "creators", null);
__decorate([
    (0, common_1.Get)('creators/trending'),
    (0, swagger_1.ApiOperation)({ summary: 'Trending creators by followers' }),
    __param(0, (0, common_1.Query)('language')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], DiscoveryController.prototype, "trendingCreators", null);
__decorate([
    (0, common_1.Get)('agencies'),
    (0, swagger_1.ApiOperation)({ summary: 'Discover agencies (Wikidata + business DB)' }),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], DiscoveryController.prototype, "agencies", null);
__decorate([
    (0, common_1.Get)('websites'),
    (0, swagger_1.ApiOperation)({ summary: 'Discover websites (Wayback Machine CDX)' }),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], DiscoveryController.prototype, "websites", null);
__decorate([
    (0, common_1.Get)('products'),
    (0, swagger_1.ApiOperation)({ summary: 'Discover products (Open Food Facts)' }),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], DiscoveryController.prototype, "products", null);
__decorate([
    (0, common_1.Get)('brands'),
    (0, swagger_1.ApiOperation)({ summary: 'Discover brands (Wikidata)' }),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], DiscoveryController.prototype, "brands", null);
__decorate([
    (0, common_1.Get)('local'),
    (0, swagger_1.ApiOperation)({ summary: 'Discover local places (Nominatim OSM)' }),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('lat')),
    __param(2, (0, common_1.Query)('lon')),
    __param(3, (0, common_1.Query)('type')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, Number, Object]),
    __metadata("design:returntype", void 0)
], DiscoveryController.prototype, "local", null);
__decorate([
    (0, common_1.Get)('marketplace'),
    (0, swagger_1.ApiOperation)({ summary: 'Discover marketplace repos + products' }),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], DiscoveryController.prototype, "marketplace", null);
exports.DiscoveryController = DiscoveryController = __decorate([
    (0, swagger_1.ApiTags)('Discovery'),
    (0, common_1.Controller)('discovery'),
    __metadata("design:paramtypes", [discovery_service_1.DiscoveryService])
], DiscoveryController);
//# sourceMappingURL=discovery.controller.js.map