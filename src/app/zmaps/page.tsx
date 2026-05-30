"use client";

import { useState } from "react";
import { MapPin, Search, Navigation, Compass, Clock, Star } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const PLACE_TYPES = ["Restaurants", "Hotels", "Hospitals", "Banks", "Schools", "Parks", "Cafes", "Shopping"];

const NEARBY = [
  { name: "The Grand Cafe", type: "Restaurant", distance: "0.3 km", rating: 4.6, open: true },
  { name: "City Central Hospital", type: "Hospital", distance: "0.8 km", rating: 4.8, open: true },
  { name: "TechHub Coworking", type: "Office", distance: "1.2 km", rating: 4.5, open: true },
  { name: "Green Park", type: "Park", distance: "0.5 km", rating: 4.7, open: true },
  { name: "Metro Station", type: "Transport", distance: "0.4 km", rating: 4.3, open: true },
];

export default function ZMapsPage() {
  const [search, setSearch] = useState("");
  const [activeType, setActiveType] = useState("Restaurants");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="flex flex-1 overflow-hidden" style={{ height: "calc(100vh - 56px)" }}>
        {/* Sidebar */}
        <div className="w-96 bg-white border-r border-[#dadce0] flex flex-col overflow-hidden">
          {/* Search */}
          <div className="p-4 border-b border-[#dadce0]">
            <div className="flex items-center gap-3 bg-[#f8f9fa] rounded-xl px-4 py-3 border border-[#dadce0]">
              <Search size={18} className="text-[#9aa0a6]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search places, addresses..."
                className="flex-1 outline-none bg-transparent text-[#202124] placeholder-[#9aa0a6] text-sm"
              />
            </div>

            {/* Quick types */}
            <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
              {PLACE_TYPES.map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                    activeType === type ? "bg-[#34a853] text-white" : "bg-[#f1f3f4] text-[#5f6368]"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Directions */}
          <div className="p-4 border-b border-[#dadce0] bg-[#f8f9fa]">
            <div className="flex items-center gap-3">
              <Navigation size={18} className="text-[#34a853]" />
              <div className="flex-1">
                <p className="text-sm font-medium text-[#202124]">Get Directions</p>
                <p className="text-xs text-[#5f6368]">Enter destination to navigate</p>
              </div>
              <button className="px-3 py-1.5 bg-[#34a853] text-white text-xs font-medium rounded-full">
                Go
              </button>
            </div>
          </div>

          {/* Nearby places */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4">
              <p className="text-sm font-semibold text-[#202124] mb-3 flex items-center gap-2">
                <Compass size={16} className="text-[#34a853]" />
                Nearby {activeType}
              </p>
              <div className="space-y-3">
                {NEARBY.map((place, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#f8f9fa] cursor-pointer transition-colors border border-transparent hover:border-[#dadce0]"
                  >
                    <div className="w-10 h-10 bg-[#e6f4ea] rounded-xl flex items-center justify-center shrink-0">
                      <MapPin size={18} className="text-[#34a853]" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#202124]">{place.name}</p>
                      <p className="text-xs text-[#5f6368]">{place.type}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-[#9aa0a6]">{place.distance}</span>
                        <div className="flex items-center gap-1">
                          <Star size={10} className="text-[#f29900] fill-[#f29900]" />
                          <span className="text-xs text-[#5f6368]">{place.rating}</span>
                        </div>
                        <span className={`text-xs font-medium ${place.open ? "text-[#34a853]" : "text-[#ea4335]"}`}>
                          {place.open ? "Open" : "Closed"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Map placeholder */}
        <div className="flex-1 relative bg-[#e8f0d8]">
          <div className="absolute inset-0 flex items-center justify-center flex-col gap-4">
            <div className="w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center">
              <MapPin size={48} className="text-[#34a853]" />
            </div>
            <div className="text-center bg-white rounded-2xl shadow-lg px-8 py-6">
              <h3 className="text-xl font-bold text-[#202124] mb-2">ZMaps</h3>
              <p className="text-sm text-[#5f6368] mb-4">Interactive map powered by OpenStreetMap</p>
              <p className="text-xs text-[#9aa0a6]">Full map rendering available with OSM integration</p>
            </div>
          </div>

          {/* Map controls */}
          <div className="absolute right-4 bottom-1/2 flex flex-col gap-2">
            <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center text-[#5f6368] hover:text-[#202124] font-bold text-lg">+</button>
            <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center text-[#5f6368] hover:text-[#202124] font-bold text-lg">−</button>
          </div>

          <div className="absolute bottom-4 right-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md text-sm text-[#34a853] font-medium hover:shadow-lg transition-shadow">
              <Navigation size={16} /> My Location
            </button>
          </div>

          {/* Powered by */}
          <div className="absolute bottom-4 left-4 text-xs text-[#5f6368] bg-white px-3 py-1.5 rounded-full shadow">
            Powered by OpenStreetMap
          </div>
        </div>
      </div>
    </div>
  );
}
