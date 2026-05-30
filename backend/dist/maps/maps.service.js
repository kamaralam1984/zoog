"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var MapsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MapsService = void 0;
const common_1 = require("@nestjs/common");
let MapsService = MapsService_1 = class MapsService {
    constructor() {
        this.logger = new common_1.Logger(MapsService_1.name);
        this.NOMINATIM = 'https://nominatim.openstreetmap.org';
        this.OVERPASS = 'https://overpass-api.de/api/interpreter';
    }
    async geocode(query) {
        try {
            const url = `${this.NOMINATIM}/search?q=${encodeURIComponent(query)}&format=json&limit=5&addressdetails=1`;
            const res = await fetch(url, { headers: { 'User-Agent': 'Zoogel/1.0' } });
            const data = await res.json();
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
        }
        catch (e) {
            return { query, results: [] };
        }
    }
    async reverseGeocode(lat, lon) {
        try {
            const url = `${this.NOMINATIM}/reverse?lat=${lat}&lon=${lon}&format=json&addressdetails=1`;
            const res = await fetch(url, { headers: { 'User-Agent': 'Zoogel/1.0' } });
            const data = await res.json();
            return {
                lat, lon,
                name: data.display_name,
                address: data.address,
                source: 'OpenStreetMap Nominatim (Free)',
            };
        }
        catch (e) {
            return { lat, lon, error: 'Reverse geocode failed' };
        }
    }
    async searchNearby(lat, lon, type, radius = 1000) {
        const typeMap = {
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
            const data = await res.json();
            return {
                lat, lon, type, radius,
                count: (data.elements || []).length,
                places: (data.elements || []).slice(0, 20).map((e) => ({
                    id: e.id,
                    name: e.tags?.name || 'Unknown',
                    lat: e.lat,
                    lon: e.lon,
                    tags: e.tags,
                })),
                source: 'OpenStreetMap Overpass (Free)',
            };
        }
        catch (e) {
            return { lat, lon, type, error: 'Nearby search failed' };
        }
    }
};
exports.MapsService = MapsService;
exports.MapsService = MapsService = MapsService_1 = __decorate([
    (0, common_1.Injectable)()
], MapsService);
//# sourceMappingURL=maps.service.js.map