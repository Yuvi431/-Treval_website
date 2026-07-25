"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Calendar, Compass, Sliders, Info, ChevronDown } from "lucide-react";
import { Button } from "../ui/Button";
import { cn } from "@/lib/utils";

interface HeroSearchProps {
  destinations: { slug: string; name: string }[];
}

export function HeroSearch({ destinations }: HeroSearchProps) {
  const router = useRouter();
  
  // State variables
  const [activeTab, setActiveTab] = React.useState("rajasthan"); // rajasthan | sameday | customise
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedDest, setSelectedDest] = React.useState("");
  const [selectedDuration, setSelectedDuration] = React.useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === "customise") {
      router.push("/custom-package");
      return;
    }
    
    const params = new URLSearchParams();
    if (searchQuery) params.set("search", searchQuery);
    if (selectedDest) params.set("destination", selectedDest);
    if (selectedDuration) params.set("duration", selectedDuration);
    
    router.push(`/packages?${params.toString()}`);
  };

  // ── MODERN TABBED SEARCH CAPSULE (Wanderlav Style) ──
  return (
    <div className="w-full max-w-5xl mx-auto shadow-2xl hover:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-1.5 transition-all duration-300 rounded-3xl md:rounded-full border border-accent/30 bg-white p-5 md:p-4">
      <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-0 items-center">
        {/* Field 1: Keyword search / Location */}
        <div className="flex flex-col justify-center px-4 md:px-6 py-3 md:py-0 border-b md:border-b-0 md:border-r border-stone-100">
          <label htmlFor="hero-search-location" className="text-[10px] uppercase tracking-widest text-stone-900 font-bold mb-1.5 flex items-center">
            <MapPin size={12} className="mr-1.5 text-accent" />
            Location
          </label>
          <input
            id="hero-search-location"
            type="text"
            placeholder="Where do you want to go?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-0 p-0 text-xs font-semibold focus:outline-none focus:ring-0 text-stone-850 placeholder:text-stone-450 w-full"
          />
        </div>

        {/* Field 2: Destination Select / Date equivalent */}
        <div className="flex flex-col justify-center px-4 md:px-6 py-3 md:py-0 border-b md:border-b-0 md:border-r border-stone-100">
          <label htmlFor="hero-search-destination" className="text-[10px] uppercase tracking-widest text-stone-900 font-bold mb-1.5 flex items-center">
            <Compass size={12} className="mr-1.5 text-accent" />
            Destination
          </label>
          <div className="relative flex items-center pr-4">
            <select
              id="hero-search-destination"
              value={selectedDest}
              onChange={(e) => setSelectedDest(e.target.value)}
              className="bg-transparent bg-none border-0 p-0 text-xs font-semibold focus:outline-none focus:ring-0 text-stone-850 w-full cursor-pointer appearance-none pr-6"
              style={{ 
                backgroundImage: 'none', 
                appearance: 'none', 
                WebkitAppearance: 'none', 
                MozAppearance: 'none' 
              }}
            >
              <option value="">Any Destination</option>
              {destinations.map((dest) => (
                <option key={dest.slug} value={dest.slug}>
                  {dest.name}
                </option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-0 text-stone-400 pointer-events-none" />
          </div>
        </div>

        {/* Field 3: Duration / People equivalent */}
        <div className="flex flex-col justify-center px-4 md:px-6 py-3 md:py-0 border-b md:border-b-0 border-stone-100">
          <label htmlFor="hero-search-duration" className="text-[10px] uppercase tracking-widest text-stone-900 font-bold mb-1.5 flex items-center">
            <Calendar size={12} className="mr-1.5 text-accent" />
            Duration
          </label>
          <div className="relative flex items-center pr-4">
            <select
              id="hero-search-duration"
              value={selectedDuration}
              onChange={(e) => setSelectedDuration(e.target.value)}
              className="bg-transparent bg-none border-0 p-0 text-xs font-semibold focus:outline-none focus:ring-0 text-stone-850 w-full cursor-pointer appearance-none pr-6"
              style={{ 
                backgroundImage: 'none', 
                appearance: 'none', 
                WebkitAppearance: 'none', 
                MozAppearance: 'none' 
              }}
            >
              <option value="">Any Duration</option>
              <option value="short">1-5 Days</option>
              <option value="medium">6-9 Days</option>
              <option value="long">10+ Days</option>
            </select>
            <ChevronDown size={14} className="absolute right-0 text-stone-400 pointer-events-none" />
          </div>
        </div>

        {/* Submit action */}
        <div className="flex items-center justify-end px-4 md:pr-2 pt-4 md:pt-0">
          <Button
            type="submit"
            className="w-full md:w-auto md:px-10 py-3.5 bg-stone-900 hover:bg-stone-800 text-white rounded-full shadow-md transition-all font-bold text-xs uppercase tracking-wider cursor-pointer"
          >
            Search
          </Button>
        </div>
      </form>
    </div>
  );
}
