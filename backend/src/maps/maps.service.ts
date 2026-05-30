import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class MapsService {
  private readonly logger = new Logger(MapsService.name);
  private readonly NOMINATIM = 'https://nominatim.openstreetmap.org';
  private readonly OVERPASS = 'https://overpass-api.de/api/interpreter';

  async geocode(query: string) {
    try {
      const url = `${this.NOMINATIM}/search?q=${encodeURIComponent(query)}&format=json&limit=5&addressdetails=1`;
      const res = await fetch(url, { headers: { 'User-Agent': 'Zoogel/1.0' } });
      const data = await res.json() as any[];
      return {
        query,
        results: data.map(r => ({
          id: r.place_id,
          name: r.display_name,
          lat: parseFloat(r.lat),
          lon: parseFloat(r.lon),
          type: r.type,
          address: r.address,
          boundingBox: r.boundingbox,
        })),
        source: 'OpenStreetMap Nominatim (Free)',
      };
    } catch (e) {
      return { query, results: [] };
    }
  }

  async reverseGeocode(lat: number, lon: number) {
    try {
      const url = `${this.NOMINATIM}/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`;
      const res = await fetch(url, { headers: { 'User-Agent': 'Zoogel/1.0' } });
      const data = await res.json() as any;
      return {
        lat, lon,
        name: data.display_name,
        address: data.address,
        source: 'OpenStreetMap Nominatim (Free)',
      };
    } catch (e) {
      return { lat, lon, error: 'Reverse geocode failed' };
    }
  }

  async searchNearby(lat: number, lon: number, type: string, radius = 1000) {
    const typeMap: Record<string, string> = {
      restaurant: 'amenity=restaurant',
      hospital: 'amenity=hospital',
      hotel: 'tourism=hotel',
      bank: 'amenity=bank',
      school: 'amenity=school',
      park: 'leisure=park',
      cafe: 'amenity=cafe',
      pharmacy: 'amenity=pharmacy',
    };
    const filter = typeMap[type.toLowerCase()] || `amenity=${type}`;
    const query = `[out:json][timeout:10];(node[${filter}](around:${radius},${lat},${lon}););out body;`;

    try {
      const res = await fetch(this.OVERPASS, {
        method: 'POST',
        body: `data=${encodeURIComponent(query)}`,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });
      const data = await res.json() as any;
      return {
        lat, lon, type, radius,
        count: (data.elements || []).length,
        places: (data.elements || []).slice(0, 20).map((e: any) => ({
          id: e.id,
          name: e.tags?.name || 'Unknown',
          lat: e.lat,
          lon: e.lon,
          tags: e.tags,
        })),
        source: 'OpenStreetMap Overpass (Free)',
      };
    } catch (e) {
      return { lat, lon, type, error: 'Nearby search failed' };
    }
  }
}
