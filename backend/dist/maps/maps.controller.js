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
exports.MapsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const maps_service_1 = require("./maps.service");
let MapsController = class MapsController {
    constructor(svc) {
        this.svc = svc;
    }
    geocode(q) { return this.svc.geocode(q); }
    reverse(lat, lon) {
        return this.svc.reverseGeocode(+lat, +lon);
    }
    nearby(lat, lon, type = 'restaurant', radius = 1000) {
        return this.svc.searchNearby(+lat, +lon, type, +radius);
    }
};
exports.MapsController = MapsController;
__decorate([
    (0, common_1.Get)('geocode'),
    (0, swagger_1.ApiOperation)({ summary: 'Geocode a location query (OSM Nominatim)' }),
    __param(0, (0, common_1.Query)('q')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MapsController.prototype, "geocode", null);
__decorate([
    (0, common_1.Get)('reverse'),
    (0, swagger_1.ApiOperation)({ summary: 'Reverse geocode coordinates' }),
    __param(0, (0, common_1.Query)('lat')),
    __param(1, (0, common_1.Query)('lon')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], MapsController.prototype, "reverse", null);
__decorate([
    (0, common_1.Get)('nearby'),
    (0, swagger_1.ApiOperation)({ summary: 'Search nearby places (OSM Overpass)' }),
    __param(0, (0, common_1.Query)('lat')),
    __param(1, (0, common_1.Query)('lon')),
    __param(2, (0, common_1.Query)('type')),
    __param(3, (0, common_1.Query)('radius')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Object, Object]),
    __metadata("design:returntype", void 0)
], MapsController.prototype, "nearby", null);
exports.MapsController = MapsController = __decorate([
    (0, swagger_1.ApiTags)('Maps'),
    (0, common_1.Controller)('maps'),
    __metadata("design:paramtypes", [maps_service_1.MapsService])
], MapsController);
//# sourceMappingURL=maps.controller.js.map