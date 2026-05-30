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
exports.GraphController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const graph_service_1 = require("./graph.service");
let GraphController = class GraphController {
    constructor(svc) {
        this.svc = svc;
    }
    stats() { return this.svc.getStats(); }
    search(q, type, limit = 20) {
        return this.svc.search(q, type, +limit);
    }
    byType(type, page = 1, limit = 20) {
        return this.svc.getByType(type, +page, +limit);
    }
    node(id) { return this.svc.getNode(id); }
    addNode(body) {
        return this.svc.addNode(body.name, body.type, body);
    }
    addEdge(body) {
        return this.svc.addEdge(body.fromId, body.toId, body.relation, body.description);
    }
    rebuild() { return this.svc.rebuildGraph(); }
};
exports.GraphController = GraphController;
__decorate([
    (0, common_1.Get)('stats'),
    (0, swagger_1.ApiOperation)({ summary: 'Graph statistics — node/edge counts by type' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GraphController.prototype, "stats", null);
__decorate([
    (0, common_1.Get)('search'),
    (0, swagger_1.ApiOperation)({ summary: 'Search knowledge graph nodes' }),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('type')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], GraphController.prototype, "search", null);
__decorate([
    (0, common_1.Get)('type/:type'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all nodes of a type (company/startup/software/...)' }),
    __param(0, (0, common_1.Param)('type')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], GraphController.prototype, "byType", null);
__decorate([
    (0, common_1.Get)('node/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get node with all connections' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], GraphController.prototype, "node", null);
__decorate([
    (0, common_1.Post)('node'),
    (0, swagger_1.ApiOperation)({ summary: 'Add a node to the knowledge graph' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GraphController.prototype, "addNode", null);
__decorate([
    (0, common_1.Post)('edge'),
    (0, swagger_1.ApiOperation)({ summary: 'Add a relationship (edge) between two nodes' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], GraphController.prototype, "addEdge", null);
__decorate([
    (0, common_1.Post)('rebuild'),
    (0, swagger_1.ApiOperation)({ summary: 'Rebuild graph from existing DB data' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GraphController.prototype, "rebuild", null);
exports.GraphController = GraphController = __decorate([
    (0, swagger_1.ApiTags)('Knowledge Graph'),
    (0, common_1.Controller)('graph'),
    __metadata("design:paramtypes", [graph_service_1.GraphService])
], GraphController);
//# sourceMappingURL=graph.controller.js.map