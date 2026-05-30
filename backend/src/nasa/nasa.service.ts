import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class NasaService {
  private readonly logger = new Logger(NasaService.name);
  private readonly BASE = 'https://api.nasa.gov';
  private key: string;

  constructor(private config: ConfigService) {
    this.key = this.config.get('NASA_API_KEY', 'DEMO_KEY');
  }

  async getApod() {
    try {
      const res = await fetch(`${this.BASE}/planetary/apod?api_key=${this.key}`);
      const data = await res.json() as any;
      return {
        title: data.title,
        date: data.date,
        explanation: data.explanation,
        url: data.url,
        hdUrl: data.hdurl,
        mediaType: data.media_type,
        copyright: data.copyright,
        source: 'NASA APOD (Free)',
      };
    } catch (e) {
      return { error: 'NASA APOD unavailable' };
    }
  }

  async searchImages(query: string, page = 1) {
    try {
      const res = await fetch(`https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}&media_type=image&page=${page}&page_size=10`);
      const data = await res.json() as any;
      const items = data.collection?.items || [];
      return {
        query,
        total: data.collection?.metadata?.total_hits || 0,
        page,
        results: items.map((item: any) => ({
          title: item.data?.[0]?.title,
          description: item.data?.[0]?.description,
          date: item.data?.[0]?.date_created,
          nasaId: item.data?.[0]?.nasa_id,
          thumbnail: item.links?.[0]?.href,
          center: item.data?.[0]?.center,
        })),
        source: 'NASA Images (Free)',
      };
    } catch (e) {
      return { query, total: 0, page, results: [] };
    }
  }

  async getMarsPhotos(sol = 1000) {
    try {
      const res = await fetch(`${this.BASE}/mars-photos/api/v1/rovers/curiosity/photos?sol=${sol}&api_key=${this.key}&page=1`);
      const data = await res.json() as any;
      return {
        sol,
        rover: 'Curiosity',
        photos: (data.photos || []).slice(0, 10).map((p: any) => ({
          id: p.id,
          imgSrc: p.img_src,
          earthDate: p.earth_date,
          camera: p.camera?.full_name,
        })),
        source: 'NASA Mars Rover (Free)',
      };
    } catch (e) {
      return { error: 'Mars photos unavailable', sol };
    }
  }

  async getNeoFeed() {
    try {
      const today = new Date().toISOString().split('T')[0];
      const res = await fetch(`${this.BASE}/neo/rest/v1/feed?start_date=${today}&end_date=${today}&api_key=${this.key}`);
      const data = await res.json() as any;
      const neos = Object.values(data.near_earth_objects || {}).flat() as any[];
      return {
        date: today,
        count: data.element_count || 0,
        asteroids: neos.slice(0, 5).map((n: any) => ({
          name: n.name,
          diameter: n.estimated_diameter?.kilometers,
          hazardous: n.is_potentially_hazardous_asteroid,
          closeApproach: n.close_approach_data?.[0]?.close_approach_date,
          velocity: n.close_approach_data?.[0]?.relative_velocity?.kilometers_per_hour,
        })),
        source: 'NASA NeoWs (Free)',
      };
    } catch (e) {
      return { error: 'NEO data unavailable' };
    }
  }
}
