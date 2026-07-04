const API_URL = "https://script.google.com/macros/s/AKfycbz_dmqNcmF9r_RAKhSAcCo76MXLH-uB4OZKoCdDTBxKlf69N95UgIiXgKEqI_KOR3N-/exec";
const SECRET_TOKEN = "MarudharToursSecureToken2026";

const TESTIMONIALS = [
  {
    id: 301,
    title: "Rajesh & Meera Sharma",
    content: "<p>Our custom family trip to Udaipur and Jaisalmer with Marudhar Tours India was absolutely outstanding. The heritage stays, camel safaris, and seamless luxury transport made it unforgettable. Their local guide in Udaipur had incredible stories!</p>",
    rating: 5,
    location: "Mumbai, India",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200"
  },
  {
    id: 302,
    title: "Thomas K. Vance",
    content: "<p>Varanasi and Agra were mind-blowing. Seeing the Taj Mahal at sunrise is a memory my wife and I will cherish forever. MTI organized everything flawlessly, including our flights and guide details.</p>",
    rating: 5,
    location: "San Francisco, USA",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200"
  },
  {
    id: 303,
    title: "Sanjay Singhania",
    content: "<p>We requested a custom itinerary to cover both Rajasthan and a quick escape to Kerala. The team at Marudhar Tours India handled the out-of-state coordination beautifully. Truly a bespoke service!</p>",
    rating: 5,
    location: "Delhi, India",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200"
  }
];

const FAQS = [
  {
    id: 401,
    title: "Do you only operate in Rajasthan, or other states too?",
    answer: "Our core specialization is Rajasthan, though we also arrange Golden Triangle extensions (Delhi–Agra) on request.",
    category: "Destinations"
  },
  {
    id: 402,
    title: "Can I customize a package instead of booking a fixed itinerary?",
    answer: "Yes — every package shown on our site is a starting template. We adjust duration, hotels, and stops to match your needs.",
    category: "Customization"
  },
  {
    id: 403,
    title: "What's the best time of year to visit Rajasthan?",
    answer: "October to March offers the most comfortable weather for sightseeing and desert activities; summers (April–June) are best avoided for daytime touring.",
    category: "Destinations"
  },
  {
    id: 404,
    title: "Do your packages include hotel stays?",
    answer: "Most packages include accommodation; you can also book hotels separately through our Hotel Booking service if you only need lodging.",
    category: "Booking & Pricing"
  },
  {
    id: 405,
    title: "Is airport or railway station pickup included?",
    answer: "Yes, pickup and drop are included in most multi-day packages — confirm specifics for your itinerary at enquiry.",
    category: "Booking & Pricing"
  },
  {
    id: 406,
    title: "Can you arrange a private cab without a full tour package?",
    answer: "Yes, our Cab Rental service is available standalone for point-to-point travel or full-day hire.",
    category: "Transport"
  },
  {
    id: 407,
    title: "Do your packages include all meals?",
    answer: "Meal inclusions vary by package — most include breakfast, with options to add full-board plans.",
    category: "Booking & Pricing"
  },
  {
    id: 408,
    title: "Do you offer family-friendly itineraries?",
    answer: "Yes — our Family Tours are designed with shorter drive times, kid-friendly stops, and flexible pacing.",
    category: "Packages"
  },
  {
    id: 409,
    title: "What's included in a desert safari package?",
    answer: "Typically jeep or camel safari, cultural performances, and either a sunset experience or an overnight desert camp stay, depending on the package chosen.",
    category: "Packages"
  },
  {
    id: 410,
    title: "Do you arrange honeymoon packages with private experiences?",
    answer: "Yes, our Honeymoon Tours include options like private candlelight dinners, palace-view stays, and couple-focused itineraries.",
    category: "Packages"
  },
  {
    id: 411,
    title: "How far in advance should I book?",
    answer: "We recommend at least 3–4 weeks ahead in peak season (Oct–Mar) and festival periods, though we do accommodate shorter-notice requests when possible.",
    category: "Booking & Pricing"
  },
  {
    id: 412,
    title: "What documents do I need for booking?",
    answer: "A valid government ID (Aadhaar/Passport) for hotel check-ins is generally required; foreign nationals should carry passport and visa documents.",
    category: "Booking & Pricing"
  }
];

async function importExtra() {
  console.log("🚀 Starting testimonials and FAQs import to Google Sheets...");

  // 1. Import Testimonials
  console.log("\n--- Importing Testimonials ---");
  for (const test of TESTIMONIALS) {
    const payload = {
      token: SECRET_TOKEN,
      action: "create",
      sheet: "testimonials",
      data: test
    };

    console.log(`Uploading testimonial: ${test.title}...`);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        redirect: "follow"
      });
      const text = await res.text();
      console.log(`  ✅ ${test.title} => ${res.status} ${text.substring(0, 100)}`);
    } catch (err) {
      console.error(`  ❌ ${test.title} => ${err.message}`);
    }
    await new Promise(r => setTimeout(r, 1000));
  }

  // 2. Import FAQs
  console.log("\n--- Importing FAQs ---");
  for (const faq of FAQS) {
    const payload = {
      token: SECRET_TOKEN,
      action: "create",
      sheet: "faqs",
      data: faq
    };

    console.log(`Uploading FAQ: ${faq.title}...`);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        redirect: "follow"
      });
      const text = await res.text();
      console.log(`  ✅ ${faq.title} => ${res.status} ${text.substring(0, 100)}`);
    } catch (err) {
      console.error(`  ❌ ${faq.title} => ${err.message}`);
    }
    await new Promise(r => setTimeout(r, 1000));
  }

  console.log("\n🎉 Extra data import completed!");
}

importExtra();
