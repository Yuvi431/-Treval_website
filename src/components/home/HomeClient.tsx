"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Compass, ShieldCheck, Map, Users, Star, ArrowRight, Award, Trophy, 
  Milestone, Sliders, Receipt, Headphones, Building2, Calendar, 
  ClipboardList, CreditCard, HeartHandshake, PhoneCall, ChevronLeft, ChevronRight, MessageSquare 
} from "lucide-react";
import { TravelPackage, Destination, Testimonial, FAQ, Blog } from "@/lib/api";
import { useDesign } from "@/context/DesignContext";
import { PackageCard } from "@/components/package/PackageCard";
import { DestinationCard } from "@/components/destination/DestinationCard";
import { HeroSearch } from "@/components/layout/HeroSearch";
import { HeroSlideshow } from "@/components/layout/HeroSlideshow";
import { TestimonialsSlider } from "@/components/layout/TestimonialsSlider";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";

interface HomeClientProps {
  packages: TravelPackage[];
  destinations: Destination[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  blogs: Blog[];
}

export function HomeClient({ packages, destinations, testimonials, faqs, blogs }: HomeClientProps) {
  const { designVersion } = useDesign();
  const howItWorksRef = React.useRef<HTMLDivElement>(null);

  const scrollHowItWorks = (direction: "left" | "right") => {
    if (howItWorksRef.current) {
      const container = howItWorksRef.current;
      const scrollAmount = container.clientWidth * 0.8;
      if (direction === "left") {
        container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  // Format destinations for the hero dropdown search
  const heroDestinations = destinations.map((d) => ({
    slug: d.slug,
    name: d.title.rendered,
  }));

  // Accordion format for FAQs
  const faqItems = faqs.slice(0, 6).map((f) => ({
    title: f.title.rendered,
    content: f.meta.answer,
  }));

  if (designVersion === "classic") {
    // ── CLASSIC DESIGN VERSION ──
    return (
      <div className="flex flex-col">
        {/* 1. Hero Section */}
        <section className="relative min-h-[55vh] md:min-h-[90vh] flex items-center justify-center bg-stone-950 py-20 px-6 -mt-[72px] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-stone-950/95 z-10" />
          <HeroSlideshow />
          <div className="relative z-20 max-w-5xl mx-auto text-center space-y-8">
            <span className="text-[10px] md:text-xs tracking-[0.6em] uppercase text-accent font-semibold block animate-pulse">
              Royal Indian Heritage 
            </span>
            <h1 className="font-playfair text-4xl md:text-7xl font-bold !text-accent tracking-wide leading-tight">
              Discover Royal <br className="hidden md:inline" />
              <span className="text-white italic font-normal">Rajasthan</span> & India
            </h1>
            <p className="text-base md:text-lg text-white/85 max-w-2xl mx-auto font-light leading-relaxed">
              Experience bespoke luxury tours, Thar desert camel safaris, and custom itineraries curated by Marudhar Tours India. Tailored entirely to your choices.
            </p>
            <div className="pt-6">
              <HeroSearch destinations={heroDestinations} />
            </div>
          </div>
        </section>

        {/* 2. Popular Destinations */}
        <section className="py-12 md:py-16 px-6 max-w-[1600px] mx-auto w-full">
          <div className="max-w-3xl mb-12 space-y-3">
            <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-semibold block">
              Popular Rajasthan Destinations
            </span>
            <h2 className="font-playfair text-3xl md:text-5xl font-bold tracking-wide">
              Popular Destinations
            </h2>
            <p className="text-sm md:text-base text-stone-500 font-light leading-relaxed">
              From the Pink City's bazaars to the Golden City's dunes, each Rajasthan destination has its own personality. Here's where most journeys begin.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {destinations[0] && (
              <div className="md:col-span-8 h-[400px]">
                <DestinationCard destination={destinations[0]} />
              </div>
            )}
            {destinations[1] && (
              <div className="md:col-span-4 h-[400px]">
                <DestinationCard destination={destinations[1]} />
              </div>
            )}
            {destinations[2] && (
              <div className="md:col-span-4 h-[400px]">
                <DestinationCard destination={destinations[2]} />
              </div>
            )}
            {destinations[3] && (
              <div className="md:col-span-8 h-[400px]">
                <DestinationCard destination={destinations[3]} />
              </div>
            )}
          </div>
        </section>

        {/* 3. Why Choose Us */}
        <section className="bg-background text-foreground py-12 md:py-16 px-6 border-y border-[var(--border-color)]">
          <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 relative aspect-[4/3] w-full overflow-hidden border-2 border-accent/20 p-2 bg-stone-100">
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=1200"
                  alt="Marudhar Desert Experience"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="absolute top-6 left-6 bg-primary text-white text-[10px] uppercase tracking-widest px-4 py-2 font-semibold border border-accent/30 shadow-md">
                Land of the Kings
              </div>
            </div>
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-semibold block">
                  The Marudhar Standard
                </span>
                <h2 className="font-playfair text-3xl md:text-4xl font-bold tracking-wide text-primary">
                  Why Travelers Choose Marudhar Tours India
                </h2>
                <p className="text-sm text-foreground/85 font-light leading-relaxed">
                  We've spent over a decade learning Rajasthan's back roads, festival calendars, and best-kept rooftop views — so your trip runs smoothly and feels personal, not packaged.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-accent">
                    <Map size={18} />
                    <h4 className="font-playfair text-sm font-bold text-foreground">Local Experts, Not Call-Centre Agents</h4>
                  </div>
                  <p className="text-xs text-foreground/70 leading-relaxed font-light">
                    Every itinerary is built by someone who has actually walked that fort, eaten at that dhaba, and knows what the brochure leaves out.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-accent">
                    <Sliders size={18} />
                    <h4 className="font-playfair text-sm font-bold text-foreground">Fully Customizable Itineraries</h4>
                  </div>
                  <p className="text-xs text-foreground/70 leading-relaxed font-light">
                    Swap a city, add a day, drop a stop — your trip is built around your pace, budget, and interests, not a fixed template.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-accent">
                    <Receipt size={18} />
                    <h4 className="font-playfair text-sm font-bold text-foreground">Transparent, No-Surprise Pricing</h4>
                  </div>
                  <p className="text-xs text-foreground/70 leading-relaxed font-light">
                    What you're quoted is what you pay. No hidden "convenience fees" sprung on you at checkout.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-accent">
                    <Headphones size={18} />
                    <h4 className="font-playfair text-sm font-bold text-foreground">24/7 On-Trip Support</h4>
                  </div>
                  <p className="text-xs text-foreground/70 leading-relaxed font-light">
                    A dedicated contact is one call or WhatsApp message away throughout your journey — not just during booking.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-accent">
                    <ShieldCheck size={18} />
                    <h4 className="font-playfair text-sm font-bold text-foreground">Vetted Hotels & Drivers</h4>
                  </div>
                  <p className="text-xs text-foreground/70 leading-relaxed font-light">
                    Every property and driver in our network is personally checked for safety, cleanliness, and reliability before we recommend them.
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-accent">
                    <Building2 size={18} />
                    <h4 className="font-playfair text-sm font-bold text-foreground">Deep Rajasthan Specialization</h4>
                  </div>
                  <p className="text-xs text-foreground/70 leading-relaxed font-light">
                    We don't spread thin across all of India — Rajasthan is what we know, in detail others don't bother to learn.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Popular Packages */}
        <section className="py-12 md:py-16 px-6 max-w-[1600px] mx-auto w-full">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-semibold block">
                Featured Tour Packages
              </span>
              <h2 className="font-playfair text-3xl md:text-5xl font-bold tracking-wide">
                Featured Packages
              </h2>
              <p className="text-sm md:text-base text-stone-500 font-light leading-relaxed">
                Start with one of our most-booked itineraries — then tell us what you'd change.
              </p>
            </div>
            <div className="shrink-0">
              <Link href="/packages">
                <Button variant="outline" className="whitespace-nowrap">
                  View All Packages
                </Button>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.slice(0, 3).map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </section>

        {/* 5. Testimonials */}
        <section className="py-12 md:py-16 px-6 max-w-[1600px] mx-auto w-full">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-semibold block">
              Traveler Diaries
            </span>
            <h2 className="font-playfair text-3xl md:text-5xl font-bold tracking-wide">
              What Our Travelers Say
            </h2>
          </div>
          <TestimonialsSlider testimonials={testimonials} />
        </section>

        {/* 6. How it works */}
        <section className="py-12 md:py-16 px-6 bg-background border-y border-[var(--border-color)]">
          <div className="max-w-[1600px] mx-auto w-full">
            <div className="text-center mb-12 space-y-4">
              <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-semibold block">
                Seamless Bespoke Planning
              </span>
              <h2 className="font-playfair text-3xl md:text-5xl font-bold tracking-wide">
                How It Works
              </h2>
              <div className="w-12 h-[2px] bg-accent mx-auto mt-4" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="bg-[var(--card-bg)] border border-[var(--border-color)] p-6 flex flex-col items-center text-center space-y-4 group hover:-translate-y-2 hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-accent/5 rounded-bl-full flex items-start justify-end p-3">
                  <span className="font-playfair text-sm font-bold text-accent">01</span>
                </div>
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-300 shadow-inner">
                  <ClipboardList size={24} />
                </div>
                <h3 className="font-playfair text-base font-bold text-foreground">Tell Us Your Style</h3>
                <p className="text-xs text-foreground/75 leading-relaxed font-light">
                  Share your dates, interests, and budget through a quick enquiry — takes under two minutes.
                </p>
              </div>
              <div className="bg-[var(--card-bg)] border border-[var(--border-color)] p-6 flex flex-col items-center text-center space-y-4 group hover:-translate-y-2 hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-accent/5 rounded-bl-full flex items-start justify-end p-3">
                  <span className="font-playfair text-sm font-bold text-accent">02</span>
                </div>
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-300 shadow-inner">
                  <Map size={24} />
                </div>
                <h3 className="font-playfair text-base font-bold text-foreground">Custom Itinerary</h3>
                <p className="text-xs text-foreground/75 leading-relaxed font-light">
                  Our team builds a day-by-day plan suited to your pace, group size, and interests, usually within 24 hours.
                </p>
              </div>
              <div className="bg-[var(--card-bg)] border border-[var(--border-color)] p-6 flex flex-col items-center text-center space-y-4 group hover:-translate-y-2 hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-accent/5 rounded-bl-full flex items-start justify-end p-3">
                  <span className="font-playfair text-sm font-bold text-accent">03</span>
                </div>
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-300 shadow-inner">
                  <Sliders size={24} />
                </div>
                <h3 className="font-playfair text-base font-bold text-foreground">Refine It Together</h3>
                <p className="text-xs text-foreground/75 leading-relaxed font-light">
                  Swap a stop, add an experience, adjust the budget — we revise until it's right.
                </p>
              </div>
              <div className="bg-[var(--card-bg)] border border-[var(--border-color)] p-6 flex flex-col items-center text-center space-y-4 group hover:-translate-y-2 hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-accent/5 rounded-bl-full flex items-start justify-end p-3">
                  <span className="font-playfair text-sm font-bold text-accent">04</span>
                </div>
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-300 shadow-inner">
                  <CreditCard size={24} />
                </div>
                <h3 className="font-playfair text-base font-bold text-foreground">Confirm & Book</h3>
                <p className="text-xs text-foreground/75 leading-relaxed font-light">
                  Once you're happy, confirm with a simple booking process and transparent payment terms.
                </p>
              </div>
              <div className="bg-[var(--card-bg)] border border-[var(--border-color)] p-6 flex flex-col items-center text-center space-y-4 group hover:-translate-y-2 hover:shadow-lg transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-accent/5 rounded-bl-full flex items-start justify-end p-3">
                  <span className="font-playfair text-sm font-bold text-accent">05</span>
                </div>
                <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all duration-300 shadow-inner">
                  <HeartHandshake size={24} />
                </div>
                <h3 className="font-playfair text-base font-bold text-foreground">Travel Supported</h3>
                <p className="text-xs text-foreground/75 leading-relaxed font-light">
                  From airport pickup to the final drop-off, your dedicated contact is available throughout the trip.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ Section */}
        {faqItems.length > 0 && (
          <section className="py-12 md:py-16 px-6 max-w-4xl mx-auto w-full">
            <div className="text-center mb-12 space-y-4">
              <span className="text-[10px] tracking-[0.4em] uppercase text-accent font-semibold block">
                Common Queries
              </span>
              <h2 className="font-playfair text-3xl md:text-5xl font-bold tracking-wide">
                Frequently Asked Questions
              </h2>
            </div>
            <Accordion items={faqItems} />
          </section>
        )}
      </div>
    );
  }

  // ── MODERN REDESIGN VERSION (Kesari style) ──
  return (
    <div className="flex flex-col bg-stone-50 text-foreground font-modern">
      
      {/* 1. Modern Hero Swiper Backdrop Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-stone-100 py-20 px-6 -mt-[104px] overflow-hidden">
        {/* Dynamic backdrop slider/visual overlay - light/warm gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6]/45 via-[#FAF9F6]/15 to-transparent z-10" />
        <HeroSlideshow />

        <div className="relative z-20 max-w-xl w-full text-left space-y-6 p-8 md:p-10 bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl shadow-xl mx-auto mt-20">
          <div className="inline-block bg-accent text-white text-xs uppercase tracking-[0.2em] px-5 py-2 font-extrabold rounded-full shadow-md">
            Royal Indian Heritage
          </div>
          <h1 className="font-modern-serif text-4xl md:text-5xl font-extrabold text-stone-900 leading-tight tracking-tight">
            Discover Royal <br />
            Rajasthan & India
          </h1>
          <p className="text-sm text-stone-850 font-medium leading-relaxed">
            Experience bespoke luxury tours, Thar desert camel safaris, and custom itineraries curated by Marudhar Tours India. Tailored entirely to your choices.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <Link href="/packages">
              <button className="bg-stone-900 hover:bg-stone-850 text-white font-extrabold py-3.5 px-8 rounded-full shadow-md transition-all text-xs uppercase tracking-wider cursor-pointer">
                Explore Now
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Overlapping Hero Search Capsule Card */}
      <div className="relative z-30 max-w-5xl mx-auto w-full px-6 mt-8 md:-mt-24">
        <HeroSearch destinations={heroDestinations} />
      </div>

      {/* Floating Category Icons Grid */}
      <section className="py-12 px-6 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 justify-center">
          {[
            { label: "City Tour", icon: Compass },
            { label: "Adventure", icon: Milestone },
            { label: "Heritage", icon: Award },
            { label: "Best Seller", icon: Trophy },
            { label: "Customised", icon: Sliders },
            { label: "Day Tours", icon: Calendar }
          ].map((cat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center space-y-2 group cursor-pointer">
              <div className="w-14 h-14 rounded-full border border-stone-200 bg-white flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <cat.icon size={22} className="transition-transform group-hover:scale-110" />
              </div>
              <span className="text-[11px] font-semibold tracking-wider text-stone-600 uppercase">
                {cat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Popular Destinations (Kesari Style Circular Grid) */}
      <section className="py-12 md:py-16 px-6 max-w-[1400px] mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold block">
            explore magical landmarks
          </span>
          <h2 className="font-modern-serif text-2xl md:text-4xl font-extrabold text-stone-800">
            Popular Destinations
          </h2>
          <div className="w-12 h-1 bg-accent mx-auto rounded-full mt-3" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 pt-4 justify-center">
          {destinations.map((dest) => (
            <Link
              key={dest.id}
              href={`/destinations/${dest.slug}`}
              className="flex flex-col items-center group cursor-pointer space-y-3"
            >
              <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-white group-hover:border-accent shadow-md transition-all duration-300">
                <Image
                  src={dest.featured_media_url || "https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=600"}
                  alt={dest.title.rendered}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <span className="text-xs font-bold text-primary tracking-wide text-center uppercase group-hover:text-accent transition-colors">
                {dest.title.rendered}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Redesigned Why Choose Us Section */}
      <section className="relative bg-[#FAF9F6] text-stone-800 py-20 px-6 overflow-hidden border-y border-stone-200">
        {/* Palace landscape background image with soft fade */}
        <div className="absolute inset-0 w-full h-full opacity-[0.14] pointer-events-none select-none z-0">
          <Image
            src="https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1600"
            alt="Amber Fort Palace Jaipur background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF9F6] via-transparent to-[#FAF9F6]" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-4 border-orange-500 p-1 bg-white shadow-xl">
            <div className="relative w-full h-full overflow-hidden rounded-xl">
              <Image
                src="https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=1200"
                alt="Marudhar Desert Experience"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute top-5 left-5 bg-orange-500 text-white text-[10px] uppercase tracking-widest px-4 py-2 font-bold shadow-md rounded flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              Est. 2012
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                <span className="text-[10px] tracking-[0.4em] uppercase text-orange-600 font-bold block">
                  the marudhar advantage
                </span>
              </div>
              <h2 className="font-modern-serif text-2xl md:text-4xl font-extrabold !text-stone-900 leading-tight">
                Why Choose Marudhar Tours India?
              </h2>
              <p className="text-sm md:text-base text-stone-700 font-medium leading-relaxed max-w-2xl">
                We design <strong className="font-semibold text-orange-600">custom tours tailored to your needs</strong>, providing <strong className="font-semibold text-stone-900">private tour guides</strong>, <strong className="font-semibold text-stone-900">fully vetted luxury transport cabs</strong>, and <strong className="font-semibold text-orange-600">24/7 dedicated assistance</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {[
                { title: "Local Travel Experts", desc: "No middle-agents; you deal directly with local travel planner specialists.", icon: Map },
                { title: "Personalised Itineraries", desc: "Customized according to your budget and travel pace.", icon: Sliders },
                { title: "Clear Transparency", desc: "No hidden charges, honest quotes, and secure payment systems.", icon: Receipt },
                { title: "24/7 Support", desc: "Always available via direct call or WhatsApp messenger.", icon: Headphones }
              ].map((val, idx) => (
                <div 
                  key={idx} 
                  className="flex gap-4 p-5 rounded-2xl bg-white border border-stone-200/80 shadow-sm hover:shadow-md hover:border-orange-500/25 transition-all duration-300 transform hover:-translate-y-1 group"
                >
                  <div className="w-10 h-10 shrink-0 bg-orange-500/10 rounded-full border border-orange-500/20 flex items-center justify-center text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                    <val.icon size={18} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-modern-serif text-xs font-bold !text-stone-900 uppercase tracking-wider group-hover:!text-orange-600 transition-colors">
                      {val.title}
                    </h4>
                    <p className="text-[11px] text-stone-600 leading-relaxed font-semibold">
                      {val.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Best Selling Packages Section */}
      <section className="py-16 px-6 max-w-[1400px] mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-6 border-b border-stone-200 pb-5">
          <div className="space-y-2">
            <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold block">
              handpicked vacation plans
            </span>
            <h2 className="font-modern-serif text-2xl md:text-4xl font-extrabold text-stone-800">
              Best Selling Packages
            </h2>
          </div>
          <div>
            <Link href="/packages">
              <Button className="bg-primary hover:bg-primary-light text-white rounded-full px-6 text-xs uppercase tracking-wider">
                Explore More packages
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.slice(0, 3).map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>
 
      {/* 4.5 How It Works Section */}
      <section className="py-20 px-6 bg-white border-y border-stone-200">
        <div className="max-w-[1400px] mx-auto w-full">
          <div className="text-center mb-16 space-y-3">
            <span className="text-[10px] tracking-[0.4em] uppercase text-orange-500 font-bold block">
              Seamless Bespoke Planning
            </span>
            <h2 className="font-modern-serif text-2xl md:text-4xl font-extrabold !text-stone-800 tracking-wide">
              How It Works
            </h2>
            <div className="w-12 h-1 bg-orange-500 mx-auto rounded-full mt-3" />
          </div>

          <div 
            ref={howItWorksRef}
            className="flex overflow-x-auto snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] md:grid md:grid-cols-5 gap-6 pb-4 md:pb-0"
          >
            {[
              {
                step: "01",
                title: "Tell Us Your Style",
                desc: "Share your dates, interests, and budget through a quick enquiry — takes under two minutes.",
                icon: ClipboardList,
              },
              {
                step: "02",
                title: "Custom Itinerary",
                desc: "Our team builds a day-by-day plan suited to your pace, group size, and interests, usually within 24 hours.",
                icon: Map,
              },
              {
                step: "03",
                title: "Refine It Together",
                desc: "Swap a stop, add an experience, adjust the budget — we revise until it's right.",
                icon: Sliders,
              },
              {
                step: "04",
                title: "Confirm & Book",
                desc: "Once you're happy, confirm with a simple booking process and transparent payment terms.",
                icon: CreditCard,
              },
              {
                step: "05",
                title: "Travel Supported",
                desc: "From airport pickup to the final drop-off, your dedicated contact is available throughout the trip.",
                icon: HeartHandshake,
              },
            ].map((val, idx) => (
              <div
                key={idx}
                className="bg-white border border-stone-200/80 p-6 rounded-2xl flex flex-col items-center text-center space-y-5 group hover:-translate-y-2 hover:shadow-lg hover:border-orange-500/20 transition-all duration-300 relative overflow-hidden min-w-[260px] md:min-w-0 snap-center"
              >
                <div className="absolute top-0 right-0 w-14 h-14 bg-orange-500/5 rounded-bl-full flex items-start justify-end p-3">
                  <span className="font-modern text-[11px] font-bold text-orange-500">{val.step}</span>
                </div>
                <div className="w-14 h-14 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300 shadow-inner">
                  <val.icon size={22} />
                </div>
                <h3 className="font-modern-serif text-sm font-bold !text-stone-800 uppercase tracking-wide">
                  {val.title}
                </h3>
                <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Left/Right buttons for mobile layout */}
          <div className="flex md:hidden justify-center gap-4 mt-6">
            <button
              onClick={() => scrollHowItWorks("left")}
              className="w-10 h-10 rounded-full border border-stone-300 bg-white flex items-center justify-center text-stone-600 active:bg-stone-100 shadow-sm transition-colors cursor-pointer"
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scrollHowItWorks("right")}
              className="w-10 h-10 rounded-full border border-stone-300 bg-white flex items-center justify-center text-stone-600 active:bg-stone-100 shadow-sm transition-colors cursor-pointer"
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* 5. Modern Testimonial/Slider Quote Section */}
      <section className="bg-stone-100 py-16 px-6 border-y border-stone-200">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-[10px] tracking-[0.3em] uppercase text-primary font-bold block">
            hear from our guests
          </span>
          <h2 className="font-modern-serif text-2xl md:text-4xl font-extrabold text-stone-800">
            What Our Travelers Say
          </h2>
          <div className="w-10 h-1 bg-accent mx-auto rounded-full mt-2" />
          <TestimonialsSlider testimonials={testimonials} />
        </div>
      </section>

      {/* 6. Accordion Styled FAQ section */}
      {faqItems.length > 0 && (
        <section className="py-16 px-6 max-w-4xl mx-auto w-full">
          <div className="text-center mb-10 space-y-2">
            <span className="text-[10px] tracking-[0.4em] uppercase text-primary font-bold block">
              have questions?
            </span>
            <h2 className="font-modern-serif text-2xl md:text-4xl font-extrabold text-stone-800">
              Frequently Asked Questions
            </h2>
          </div>
          <Accordion items={faqItems} />
        </section>
      )}
    </div>
  );
}
