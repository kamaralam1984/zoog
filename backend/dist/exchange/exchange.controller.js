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
exports.ExchangeController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const exchange_service_1 = require("./exchange.service");
let ExchangeController = class ExchangeController {
    constructor(svc) {
        this.svc = svc;
    }
    getRates(base = 'USD') { return this.svc.getRates(base); }
    convert(from = 'USD', to = 'INR', amount = 1) {
        return this.svc.convert(from, to, +amount);
    }
    market() { return this.svc.getMarketOverview(); }
};
exports.ExchangeController = ExchangeController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get exchange rates for a base currency' }),
    __param(0, (0, common_1.Query)('base')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ExchangeController.prototype, "getRates", null);
__decorate([
    (0, common_1.Get)('convert'),
    (0, swagger_1.ApiOperation)({ summary: 'Convert currency amount' }),
    __param(0, (0, common_1.Query)('from')),
    __param(1, (0, common_1.Query)('to')),
    __param(2, (0, common_1.Query)('amount')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object, Object]),
    __metadata("design:returntype", void 0)
], ExchangeController.prototype, "convert", null);
__decorate([
    (0, common_1.Get)('market'),
    (0, swagger_1.ApiOperation)({ summary: 'Market overview - key currency pairs' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ExchangeController.prototype, "market", null);
exports.ExchangeController = ExchangeController = __decorate([
    (0, swagger_1.ApiTags)('Exchange Rates'),
    (0, common_1.Controller)('exchange'),
    __metadata("design:paramtypes", [exchange_service_1.ExchangeService])
], ExchangeController);
//# sourceMappingURL=exchange.controller.js.map