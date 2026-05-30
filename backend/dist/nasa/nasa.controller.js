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
exports.NasaController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const nasa_service_1 = require("./nasa.service");
let NasaController = class NasaController {
    constructor(svc) {
        this.svc = svc;
    }
    apod() { return this.svc.getApod(); }
    images(q, page = 1) { return this.svc.searchImages(q, +page); }
    mars(sol = 1000) { return this.svc.getMarsPhotos(+sol); }
    neo() { return this.svc.getNeoFeed(); }
};
exports.NasaController = NasaController;
__decorate([
    (0, common_1.Get)('apod'),
    (0, swagger_1.ApiOperation)({ summary: 'Astronomy Picture of the Day' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NasaController.prototype, "apod", null);
__decorate([
    (0, common_1.Get)('images'),
    (0, swagger_1.ApiOperation)({ summary: 'Search NASA image library' }),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], NasaController.prototype, "images", null);
__decorate([
    (0, common_1.Get)('mars'),
    (0, swagger_1.ApiOperation)({ summary: 'Mars Rover photos' }),
    __param(0, (0, common_1.Query)('sol')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], NasaController.prototype, "mars", null);
__decorate([
    (0, common_1.Get)('neo'),
    (0, swagger_1.ApiOperation)({ summary: 'Near Earth Objects today' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NasaController.prototype, "neo", null);
exports.NasaController = NasaController = __decorate([
    (0, swagger_1.ApiTags)('NASA'),
    (0, common_1.Controller)('nasa'),
    __metadata("design:paramtypes", [nasa_service_1.NasaService])
], NasaController);
//# sourceMappingURL=nasa.controller.js.map