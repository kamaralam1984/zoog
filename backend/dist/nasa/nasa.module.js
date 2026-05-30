"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NasaModule = void 0;
const common_1 = require("@nestjs/common");
const nasa_service_1 = require("./nasa.service");
const nasa_controller_1 = require("./nasa.controller");
let NasaModule = class NasaModule {
};
exports.NasaModule = NasaModule;
exports.NasaModule = NasaModule = __decorate([
    (0, common_1.Module)({ providers: [nasa_service_1.NasaService], controllers: [nasa_controller_1.NasaController], exports: [nasa_service_1.NasaService] })
], NasaModule);
//# sourceMappingURL=nasa.module.js.map