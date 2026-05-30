"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StartupsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const startup_entity_1 = require("./startup.entity");
const startups_service_1 = require("./startups.service");
const startups_controller_1 = require("./startups.controller");
let StartupsModule = class StartupsModule {
};
exports.StartupsModule = StartupsModule;
exports.StartupsModule = StartupsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([startup_entity_1.Startup])],
        providers: [startups_service_1.StartupsService],
        controllers: [startups_controller_1.StartupsController],
        exports: [startups_service_1.StartupsService],
    })
], StartupsModule);
//# sourceMappingURL=startups.module.js.map