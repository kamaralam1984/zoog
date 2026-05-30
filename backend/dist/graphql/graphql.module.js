"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ZoogelGraphQLModule = void 0;
const common_1 = require("@nestjs/common");
const graphql_1 = require("@nestjs/graphql");
const apollo_1 = require("@nestjs/apollo");
const path_1 = require("path");
const search_resolver_1 = require("./resolvers/search.resolver");
const business_resolver_1 = require("./resolvers/business.resolver");
const trends_resolver_1 = require("./resolvers/trends.resolver");
let ZoogelGraphQLModule = class ZoogelGraphQLModule {
};
exports.ZoogelGraphQLModule = ZoogelGraphQLModule;
exports.ZoogelGraphQLModule = ZoogelGraphQLModule = __decorate([
    (0, common_1.Module)({
        imports: [
            graphql_1.GraphQLModule.forRoot({
                driver: apollo_1.ApolloDriver,
                autoSchemaFile: (0, path_1.join)(process.cwd(), 'src/graphql/schema.gql'),
                sortSchema: true,
                playground: true,
                path: '/api/graphql',
            }),
        ],
        providers: [search_resolver_1.SearchResolver, business_resolver_1.BusinessResolver, trends_resolver_1.TrendsResolver],
    })
], ZoogelGraphQLModule);
//# sourceMappingURL=graphql.module.js.map