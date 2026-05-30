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
exports.GithubController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const github_service_1 = require("./github.service");
let GithubController = class GithubController {
    constructor(svc) {
        this.svc = svc;
    }
    searchRepos(q, sort = 'stars', page = 1) {
        return this.svc.searchRepos(q, sort, +page);
    }
    trending(lang = '', since = 'daily') {
        return this.svc.getTrending(lang, since);
    }
    searchCode(q, page = 1) {
        return this.svc.searchCode(q, +page);
    }
    getRepo(owner, repo) {
        return this.svc.getRepo(owner, repo);
    }
};
exports.GithubController = GithubController;
__decorate([
    (0, common_1.Get)('repos'),
    (0, swagger_1.ApiOperation)({ summary: 'Search GitHub repositories' }),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('sort')),
    __param(2, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object]),
    __metadata("design:returntype", void 0)
], GithubController.prototype, "searchRepos", null);
__decorate([
    (0, common_1.Get)('trending'),
    (0, swagger_1.ApiOperation)({ summary: 'Trending repositories' }),
    __param(0, (0, common_1.Query)('language')),
    __param(1, (0, common_1.Query)('since')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], GithubController.prototype, "trending", null);
__decorate([
    (0, common_1.Get)('code'),
    (0, swagger_1.ApiOperation)({ summary: 'Search code on GitHub' }),
    __param(0, (0, common_1.Query)('q')),
    __param(1, (0, common_1.Query)('page')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], GithubController.prototype, "searchCode", null);
__decorate([
    (0, common_1.Get)('repo/:owner/:repo'),
    (0, swagger_1.ApiOperation)({ summary: 'Get repository details' }),
    __param(0, (0, common_1.Param)('owner')),
    __param(1, (0, common_1.Param)('repo')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], GithubController.prototype, "getRepo", null);
exports.GithubController = GithubController = __decorate([
    (0, swagger_1.ApiTags)('GitHub'),
    (0, common_1.Controller)('github'),
    __metadata("design:paramtypes", [github_service_1.GithubService])
], GithubController);
//# sourceMappingURL=github.controller.js.map