import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class SearchResult {
  @Field() title: string;
  @Field({ nullable: true }) url: string;
  @Field({ nullable: true }) description: string;
  @Field({ nullable: true }) source: string;
  @Field({ nullable: true }) type: string;
}

@ObjectType()
export class SearchResponse {
  @Field(() => [SearchResult]) results: SearchResult[];
  @Field(() => Int) total: number;
  @Field() query: string;
}

@ObjectType()
export class BusinessType {
  @Field() id: string;
  @Field() name: string;
  @Field({ nullable: true }) industry: string;
  @Field({ nullable: true }) location: string;
  @Field({ nullable: true }) description: string;
  @Field({ nullable: true }) website: string;
  @Field({ nullable: true }) rating: string;
  @Field(() => Int, { nullable: true }) founded: number;
}

@ObjectType()
export class TrendType {
  @Field(() => Int) rank: number;
  @Field() topic: string;
  @Field({ nullable: true }) category: string;
  @Field({ nullable: true }) searches: string;
  @Field({ nullable: true }) change: string;
}
