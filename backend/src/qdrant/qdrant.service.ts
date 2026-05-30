import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { QdrantClient } from '@qdrant/js-client-rest';
import { ConfigService } from '@nestjs/config';

const VECTOR_SIZE = 384; // sentence-transformers/all-MiniLM-L6-v2

@Injectable()
export class QdrantService implements OnModuleInit {
  private readonly logger = new Logger(QdrantService.name);
  private client: QdrantClient;
  private connected = false;

  constructor(private config: ConfigService) {
    this.client = new QdrantClient({
      url: config.get('QDRANT_URL', 'http://localhost:6333'),
    });
  }

  async onModuleInit() {
    try {
      await this.client.getCollections();
      this.connected = true;
      this.logger.log('Qdrant connected');
      await this.ensureCollections();
    } catch {
      this.logger.warn('Qdrant not available — vector search disabled');
    }
  }

  private async ensureCollections() {
    const collections = ['zoogel_embeddings', 'zoogel_news_vectors', 'zoogel_business_vectors'];
    const existing = await this.client.getCollections();
    const names = existing.collections.map((c) => c.name);
    for (const name of collections) {
      if (!names.includes(name)) {
        await this.client.createCollection(name, {
          vectors: { size: VECTOR_SIZE, distance: 'Cosine' },
        });
        this.logger.log(`Created Qdrant collection: ${name}`);
      }
    }
  }

  async upsert(collection: string, id: number, vector: number[], payload: Record<string, any>) {
    if (!this.connected) return null;
    return this.client.upsert(collection, {
      points: [{ id, vector, payload }],
    });
  }

  async search(collection: string, vector: number[], limit = 5) {
    if (!this.connected) return [];
    const results = await this.client.search(collection, { vector, limit, with_payload: true });
    return results.map((r) => ({ id: r.id, score: r.score, ...r.payload }));
  }

  async deletePoint(collection: string, id: number) {
    if (!this.connected) return null;
    return this.client.delete(collection, { points: [id] });
  }

  isConnected() { return this.connected; }
}
