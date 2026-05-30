import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { Client } from '@opensearch-project/opensearch';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class OpenSearchService implements OnModuleInit {
  private readonly logger = new Logger(OpenSearchService.name);
  private client: Client;
  private connected = false;

  constructor(private config: ConfigService) {
    this.client = new Client({
      node: config.get('OPENSEARCH_URL', 'http://localhost:9200'),
    });
  }

  async onModuleInit() {
    try {
      await this.client.cluster.health({});
      this.connected = true;
      this.logger.log('OpenSearch connected');
      await this.ensureIndices();
    } catch {
      this.logger.warn('OpenSearch not available — search will use DB fallback');
    }
  }

  private async ensureIndices() {
    const indices = ['zoogel_web', 'zoogel_business', 'zoogel_software', 'zoogel_news'];
    for (const index of indices) {
      const exists = await this.client.indices.exists({ index });
      if (!exists.body) {
        await this.client.indices.create({
          index,
          body: {
            mappings: {
              properties: {
                title: { type: 'text', analyzer: 'standard' },
                description: { type: 'text' },
                url: { type: 'keyword' },
                category: { type: 'keyword' },
                createdAt: { type: 'date' },
              },
            },
          },
        });
        this.logger.log(`Created index: ${index}`);
      }
    }
  }

  async indexDocument(index: string, id: string, body: Record<string, any>) {
    if (!this.connected) return null;
    return this.client.index({ index, id, body, refresh: 'wait_for' });
  }

  async search(index: string, query: string, size = 10) {
    if (!this.connected) return { hits: [] };
    const res = await this.client.search({
      index,
      body: {
        query: {
          multi_match: {
            query,
            fields: ['title^2', 'description', 'category'],
            fuzziness: 'AUTO',
          },
        },
        size,
      },
    });
    return { hits: res.body.hits.hits.map((h: any) => ({ id: h._id, ...h._source, score: h._score })) };
  }

  async deleteDocument(index: string, id: string) {
    if (!this.connected) return null;
    return this.client.delete({ index, id });
  }

  isConnected() { return this.connected; }
}
