import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { SearchResolver } from './resolvers/search.resolver';
import { BusinessResolver } from './resolvers/business.resolver';
import { TrendsResolver } from './resolvers/trends.resolver';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/graphql/schema.gql'),
      sortSchema: true,
      playground: true,
      path: '/api/graphql',
    }),
  ],
  providers: [SearchResolver, BusinessResolver, TrendsResolver],
})
export class ZoogelGraphQLModule {}
