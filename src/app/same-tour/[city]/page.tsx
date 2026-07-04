import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Calendar, Hotel, Car, ArrowLeft } from "lucide-react";
import { InquiryForm } from "@/components/package/InquiryForm";
import { Accordion } from "@/components/ui/Accordion";

export interface CityData {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  highlights: string[];
  itinerarySummary: string;
  bestTime: string;
}

export const CITY_DATABASE: Record<string, CityData> = {
  delhi: {
    title: "Delhi: Capital Heritage Tour",
    subtitle: "Gateway to the Grand Rajasthan Odyssey",
    description: "Delhi, the capital of India, is a massive metropolitan area in the country’s north. In Old Delhi, a neighborhood dating to the 1600s, stands the imposing Mughal-era Red Fort and the sprawling Jama Masjid mosque. Nearby is Chandni Chowk, a vibrant bazaar filled with food carts, sweet shops, and spice stalls.",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200",
    highlights: [
      "Guided tour of Red Fort and Jama Masjid in Old Delhi",
      "Traditional cycle rickshaw ride through Chandni Chowk bazaars",
      "Explore Qutub Minar, Humayun's Tomb, and India Gate in New Delhi",
      "Luxury SUV transfers and expert local English-speaking guides"
    ],
    itinerarySummary: "Day 1 - 2 of the Grand Rajasthan Odyssey. Covers international arrival, heritage walks, and airport transfers.",
    bestTime: "October to March"
  },
  agra: {
    title: "Agra: Taj Mahal & Mughal Splendor",
    subtitle: "Home to the Monument of Eternal Love",
    description: "Agra is a city on the banks of the Yamuna river in the northern state of Uttar Pradesh. It is famous for the Taj Mahal, Agra Fort, and Fatehpur Sikri, all of which are UNESCO World Heritage Sites. Witness the Taj Mahal change colors during a breathtaking sunrise guided tour.",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200",
    highlights: [
      "Guided sunrise tour of the Taj Mahal with pre-booked VIP entry",
      "Explore the majestic Agra Fort and the Tomb of Itmad-ud-Daulah (Baby Taj)",
      "Excursion to the imperial ghost city of Fatehpur Sikri",
      "Private luxury road transfer via the Yamuna Expressway"
    ],
    itinerarySummary: "Day 2 - 3 of the Grand Rajasthan Odyssey. Highlights the Mughal heritage and architectural marvels.",
    bestTime: "October to March"
  },
  jaipur: {
    title: "Jaipur: Royal Pink City & Palaces",
    subtitle: "The Majestic Capital of Rajasthan",
    description: "Jaipur is the capital of India’s Rajasthan state. It evokes the royal family that once ruled the region and that, in 1727, founded what is now called the Old City, or 'Pink City' for its trademark building color. At the center of its stately street grid stands the opulent, colonnaded City Palace complex.",
    image: "https://images.unsplash.com/photo-1477584322904-48618db1858d?q=80&w=1200",
    highlights: [
      "Jeep transfer and private tour of the hilltop Amber Fort",
      "Photograph the stunning honeycomb lattice facade of Hawa Mahal",
      "Explore the royal courtyards, museums, and armor collection at City Palace",
      "Stroll through traditional astronomical instruments at Jantar Mantar"
    ],
    itinerarySummary: "Day 3 - 5 of the Grand Rajasthan Odyssey. Focuses on Rajput architecture, history, and bazaar shopping.",
    bestTime: "September to April"
  },
  "sawai-madhopur": {
    title: "Sawai Madhopur: Ranthambore Wilderness",
    subtitle: "Royal Bengal Tigers in their Natural Habitat",
    description: "Sawai Madhopur is the gateway to the world-renowned Ranthambore National Park, famous for its wild Bengal tigers. The park is home to a rich variety of wildlife including leopards, striped hyenas, sambar deer, and hundreds of species of birds, set against the backdrop of the historic 10th-century Ranthambore Fort.",
    image: "https://images.unsplash.com/photo-1615959189197-48400dc26c26?q=80&w=1200",
    highlights: [
      "Open-jeep or custom canter tiger safaris with expert naturalist guides",
      "Visit the high stone walls of the UNESCO site Ranthambore Fort",
      "Stay in an eco-luxury jungle lodge on the fringes of the reserve",
      "Guided birdwatching walks along Padam Talao lake"
    ],
    itinerarySummary: "Day 5 of the Grand Rajasthan Odyssey. A dedicated day for wildlife tracking, nature photography, and jungle retreats.",
    bestTime: "October to June (Safaris closed during monsoon)"
  },
  ranakpur: {
    title: "Ranakpur: Marble Jain Temple Marvel",
    subtitle: "Centuries-Old Architectural Symphony in Stone",
    description: "Ranakpur is a village near Sadri town in the Pali district of Rajasthan. It is home to one of the most prestigious and spectacular Jain temples in the world, renowned for its incredible complex architecture featuring 1,444 uniquely carved marble pillars.",
    image: "https://images.unsplash.com/photo-1601999109332-542b18dbec57?q=80&w=1200",
    highlights: [
      "Explore the 1444-pillar Jain Temple with audio guide and local priest insights",
      "Marvel at the carvings of the Sun Temple and the Parsvanath Temple",
      "Enjoy a quiet, organic satvik lunch prepared at the temple complex",
      "Private scenic drive through the picturesque Aravali Mountain passes"
    ],
    itinerarySummary: "Day 11 of the Grand Rajasthan Odyssey. A peaceful transit day exploring heritage architecture en route to Udaipur.",
    bestTime: "October to March"
  },
  ajmer: {
    title: "Ajmer: Spiritual Dargah Heritage",
    subtitle: "Center of Sufi Devotion and Historic Lakes",
    description: "Ajmer is one of the major and oldest cities in the Indian state of Rajasthan. It is surrounded by the expansive Aravali Mountains. It is home to the famous Ajmer Sharif Dargah, the domed shrine of the revered Sufi saint Khwaja Moinuddin Chishti.",
    image: "https://images.unsplash.com/photo-1618083818318-ca4fbe6dfa1e?q=80&w=1200",
    highlights: [
      "Offer prayers and experience traditional Qawwali music at Ajmer Sharif Dargah",
      "Take a peaceful evening stroll along the marble pavilions of Ana Sagar Lake",
      "Explore the archaeological wonders of the 12th-century Adhai Din Ka Jhonpra",
      "Visit the royal artifacts at Akbar's Palace Museum"
    ],
    itinerarySummary: "Day 6 of the Grand Rajasthan Odyssey. A spiritual morning trip before continuing to the holy town of Pushkar.",
    bestTime: "October to March"
  },
  pushkar: {
    title: "Pushkar: Sacred Lake & Brahma Temple",
    subtitle: "A Peaceful Oasis of Desert Spirituality",
    description: "Pushkar is a border town in Rajasthan, set on the edge of the Thar Desert. It curves around the holy Pushkar Lake, a sacred Hindu site with 52 bathing ghats. The town is home to the rare 14th-century temple dedicated to Lord Brahma.",
    image: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=1200",
    highlights: [
      "Guided tour of the rare Lord Brahma Temple, one of the few in the world",
      "Participate in a peaceful sunset prayer ceremony at the lake ghats",
      "Explore the colorful street bazaars filled with local handicrafts and incense",
      "Experience scenic camel cart rides into the surrounding desert dunes"
    ],
    itinerarySummary: "Day 6 - 7 of the Grand Rajasthan Odyssey. Offers a blend of desert village culture and sacred traditions.",
    bestTime: "October to March (Pushkar Camel Fair occurs in November)"
  },
  bikaner: {
    title: "Bikaner: Desert Forts & Camels",
    subtitle: "Vibrant Heritage on the Camel Trade Routes",
    description: "Bikaner is a city in the north of Rajasthan. It is surrounded by the Thar Desert. Junagarh Fort, a 16th-century complex of ornate buildings and halls, sits in the city center. It features exquisite red sandstone carvings and courtyards.",
    image: "https://images.unsplash.com/photo-1629814405370-136b801f99c1?q=80&w=1200",
    highlights: [
      "Explore the undefeated Junagarh Fort and its royal museum collections",
      "Visit the National Research Centre on Camels and sample fresh camel milk ice cream",
      "Walk through the intricate red sandstone havelis of the Old City",
      "Optional day excursion to the famous Karni Mata (Rat Temple) in Deshnoke"
    ],
    itinerarySummary: "Day 7 - 8 of the Grand Rajasthan Odyssey. A journey into the northern Thar Desert trade corridors.",
    bestTime: "October to March"
  },
  jaisalmer: {
    title: "Jaisalmer: Golden Fort & Thar Dunes",
    subtitle: "The Spellbinding Living Sandstone City",
    description: "Jaisalmer is a former medieval trading center and a princely state in the western state of Rajasthan, in the heart of the Thar Desert. Known as the 'Golden City,' it's distinguished by its yellow sandstone architecture and the massive Jaisalmer Fort.",
    image: "https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=1200",
    highlights: [
      "Walk the ramparts and historic alleys of the living Jaisalmer Fort",
      "Exquisite sandstone carvings at Patwon Ki Haveli and Salim Singh Ki Haveli",
      "Luxury desert camp overnight stay at the Sam Sand Dunes with folk dances",
      "Witness a memorable sunset camel safari ride deep in the desert ripples"
    ],
    itinerarySummary: "Day 8 - 10 of the Grand Rajasthan Odyssey. The ultimate desert highlights and camp experiences.",
    bestTime: "October to March"
  },
  jodhpur: {
    title: "Jodhpur: Blue City Heritage & Mehrangarh",
    subtitle: "The Majestic Fortress City of the Rathore Clan",
    description: "Jodhpur is a city in the Thar Desert of Rajasthan. Its 15th-century Mehrangarh Fort is a former palace that’s now a museum, displaying weapons, paintings, and elaborate royal palanquins. Set on a rocky outcrop, the fort overlooks the walled city’s iconic blue-painted houses.",
    image: "https://images.unsplash.com/photo-1562184594-1577aebd3920?q=80&w=1200",
    highlights: [
      "Guided tour of the towering Mehrangarh Fort, rising 400 feet above the city",
      "Stroll the serene white marble cenotaph at Jaswant Thada",
      "Explore the narrow blue alleys of the Old City with a native photographer guide",
      "Shop for traditional antiques, textiles, and spices at Sadar Clock Tower market"
    ],
    itinerarySummary: "Day 10 - 11 of the Grand Rajasthan Odyssey. Explores the military power and unique aesthetics of the Blue City.",
    bestTime: "October to March"
  }
};

export async function generateStaticParams() {
  return [
    { city: "delhi" },
    { city: "agra" },
    { city: "jaipur" },
    { city: "sawai-madhopur" },
    { city: "ranakpur" },
    { city: "ajmer" },
    { city: "pushkar" },
    { city: "bikaner" },
    { city: "jaisalmer" },
    { city: "jodhpur" }
  ];
}

interface PageProps {
  params: Promise<{ city: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const cityInfo = CITY_DATABASE[resolvedParams.city];
  if (!cityInfo) return { title: "Destination Not Found" };
  return {
    title: `${cityInfo.title} - Grand Same Day Tour Details`,
    description: `Explore details about ${cityInfo.title} as part of the Grand Rajasthan & North India Same Day Tour.`,
  };
}

export default async function CityPage({ params }: PageProps) {
  const resolvedParams = await params;
  const cityInfo = CITY_DATABASE[resolvedParams.city];
  if (!cityInfo) {
    notFound();
  }

  return (
    <div className="flex flex-col">
      {/* Hero Banner Section */}
      <section className="relative min-h-[50vh] md:min-h-[70vh] flex items-center justify-center bg-stone-950 py-20 px-6 -mt-[72px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/15 to-black/40 z-10" />
        <div className="absolute inset-0 z-0 bg-stone-900">
          <div 
            className="w-full h-full opacity-45 bg-cover bg-center" 
            style={{ backgroundImage: `url(${cityInfo.image})` }}
          />
        </div>

        <div className="relative z-20 max-w-5xl mx-auto text-center space-y-6 pt-10">
          <Link 
            href="/same-tour" 
            className="inline-flex items-center text-xs tracking-widest uppercase text-accent hover:text-white transition-colors space-x-2 bg-black/30 px-4 py-2 border border-accent/20"
          >
            <ArrowLeft size={12} />
            <span>Back to Same Day Tour</span>
          </Link>
          <span className="text-[10px] md:text-xs tracking-[0.6em] uppercase text-accent font-semibold block pt-2">
            Same Day Tour Stop
          </span>
          <h1 className="font-playfair text-3xl md:text-5xl font-bold !text-accent tracking-wide leading-tight">
            {cityInfo.title}
          </h1>
          <p className="text-sm md:text-base text-white/90 max-w-2xl mx-auto font-light leading-relaxed">
            {cityInfo.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className="py-16 px-6 max-w-[1600px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Panel: Content details */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Overview */}
            <section className="space-y-4">
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-foreground border-b border-[var(--border-color)] pb-3">
                About this Destination
              </h2>
              <p className="text-sm text-foreground/85 leading-relaxed font-light">
                {cityInfo.description}
              </p>
            </section>

            {/* Highlights */}
            <section className="space-y-4">
              <h2 className="font-playfair text-2xl font-bold text-foreground border-b border-[var(--border-color)] pb-3">
                Key Experiences & Inclusions here
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cityInfo.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start text-xs text-foreground/90 font-light">
                    <span className="text-accent mr-2 font-bold shrink-0">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Itinerary Schedule Details */}
            <section className="border border-[var(--border-color)] bg-[var(--card-bg)] p-6 space-y-3">
              <h3 className="font-playfair text-lg font-bold text-foreground">Itinerary Integration</h3>
              <p className="text-xs text-foreground/80 leading-relaxed font-light">
                {cityInfo.itinerarySummary}
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-accent">
                <span>Best time to visit: {cityInfo.bestTime}</span>
              </div>
            </section>

            {/* Back Button */}
            <div className="pt-6">
              <Link 
                href="/same-tour" 
                className="inline-flex items-center text-xs uppercase tracking-widest text-white bg-primary hover:bg-primary-light px-6 py-3 transition-colors border border-accent/20 font-bold"
              >
                View Full 12-Day Same Day Tour Itinerary
              </Link>
            </div>

          </div>

          {/* Right Panel: Booking Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-[100px] space-y-6">
              <InquiryForm packageName={`Inquiry about ${cityInfo.title} (Same Tour)`} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
