import * as React from "react";
import { Map } from "react-map-gl/maplibre";
import { Marker } from "react-map-gl/maplibre";
import { motion, AnimatePresence } from "framer-motion";
import { CitySearchInput } from "@/src/components/search/city-search-input";

export interface CityData {
  name: string;
  country: string;
  lat: number;
  lng: number;
  wikiDataId?: string;
}

export function DestinationPicker({
  value,
  onChange,
}: {
  value: CityData | null;
  onChange: (val: CityData | null) => void;
}) {
  return (
    <div className="space-y-3 relative">
      <label className="block text-sm font-medium text-text-primary">Destination</label>
      
      <div className="relative z-20">
        <CitySearchInput
          onSelect={onChange}
          placeholder="Search for a city or country..."
        />
      </div>

      {/* Map Reveal */}
      <AnimatePresence>
        {value && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 200, opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="w-full rounded-xl overflow-hidden relative"
          >
            <Map
              initialViewState={{
                longitude: value.lng,
                latitude: value.lat,
                zoom: 11,
              }}
              mapStyle="https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json"
              interactive={true}
            >
              <Marker longitude={value.lng} latitude={value.lat}>
                <div className="relative -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                  <span className="absolute animate-ping rounded-full bg-accent-primary opacity-30 h-8 w-8" />
                  <div className="relative h-4 w-4 rounded-full border-2 border-white bg-accent-primary shadow-lg" />
                </div>
              </Marker>
            </Map>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
