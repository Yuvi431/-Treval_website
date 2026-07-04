import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { MapPin, ArrowRight } from "lucide-react";
import { CITY_DATABASE } from "./[city]/page";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "Same Day Tour Stops - Marudhar Tours India",
  description: "Explore our curated stops for the Same Day Tour. Click on any city to view detailed daily highlights and local attractions.",
  alternates: {
    canonical: "/same-tour",
  },
};

export default function SameTourPage() {
  return (
    <div className="py-16 px-6 max-w-[1600px] mx-auto w-full">
      <div className="mb-16 space-y-4 max-w-3xl">
        <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-semibold block">
          Explore India in a Day
        </span>
        <h1 className="font-playfair text-4xl md:text-5xl font-bold tracking-wide">
          Same Day Tour
        </h1>
        <p className="text-base text-foreground/75 font-light leading-relaxed">
          Discover the best of India&apos;s iconic cities with our expertly curated same day tours. Each destination offers a unique blend of history, culture, and unforgettable experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {Object.entries(CITY_DATABASE).map(([slug, city]) => (
          <Link
            key={slug}
            href={`/same-tour/${slug}`}
            className="group relative block w-full h-full min-h-[350px] overflow-hidden bg-stone-900 border border-[var(--border-color)]"
          >
            {/* Background Image */}
            {city.image ? (
              <Image
                src={city.image}
                alt={city.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-80"
                priority={false}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-stone-800 text-white/50 text-sm uppercase tracking-widest">
                Explore {city.title}
              </div>
            )}

            {/* Shadow overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent transition-opacity duration-300" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col justify-end h-1/2 text-white">
              <h3 className="font-playfair text-xl md:text-2xl font-bold mb-2 tracking-wide !text-white group-hover:!text-accent transition-colors">
                {city.title}
              </h3>

              <p className="text-xs text-white/75 line-clamp-2 mb-4 leading-relaxed font-light transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                {city.description}
              </p>

              <div className="flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold border-b border-white/20 pb-1 w-fit group-hover:border-accent group-hover:text-accent transition-all duration-300">
                <span>Explore</span>
                <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
