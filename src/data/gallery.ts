import wedding from "@/assets/project-wedding.jpg";
import canteen from "@/assets/project-canteen.jpg";
import festival from "@/assets/project-festival.jpg";
import resort from "@/assets/project-resort.jpg";
import canteenHero from "@/assets/canteen.jpg";
import eventsHero from "@/assets/events.jpg";
import managementHero from "@/assets/management.jpg";
import heroCatering from "@/assets/hero-catering.jpg";

export type MediaType = "photo" | "video";
export type MediaCategory = "all" | "catering" | "canteen" | "events" | "hospitality";

export type GalleryItem = {
  id: string;
  type: MediaType;
  category: MediaCategory;
  title: { en: string; ne: string };
  caption: { en: string; ne: string };
  image: string;
  videoUrl?: string;
  aspect?: string;
  projectSlug?: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "g-1",
    type: "video",
    category: "catering",
    title: { en: "Master Chef Live Grill & Gourmet Prep", ne: "मास्टर चेफ लाइभ ग्रिल र खाना तयारी" },
    caption: { en: "Live cooking counter at Soaltee Crowne Plaza wedding reception.", ne: "सोल्टी क्राउन प्लाजा विवाह रिसेप्सनमा लाइभ कुकिङ काउन्टर।" },
    image: (heroCatering as any),
    videoUrl: "https://cdn.coverr.co/videos/coverr-a-chef-preparing-a-dish-43952/720p.mp4",
    aspect: "aspect-[16/9]",
    projectSlug: "shrestha-wedding-2025",
  },
  {
    id: "g-2",
    type: "photo",
    category: "catering",
    title: { en: "Grand Mandap & Table Buffet Setup", ne: "भव्य मण्डप र टेबल बफे सेटअप" },
    caption: { en: "600-guest luxury banquet dining setup in Kathmandu.", ne: "काठमाडौंमा ६०० पाहुनाको विलासी भोज टेबल व्यवस्थापन।" },
    image: (wedding as any),
    aspect: "aspect-[4/3]",
    projectSlug: "shrestha-wedding-2025",
  },
  {
    id: "g-3",
    type: "video",
    category: "canteen",
    title: { en: "Corporate Canteen Hot Buffet Service", ne: "कर्पोरेट क्यान्टिन तातो खाना सेवा" },
    caption: { en: "Daily fresh lunch service for 220 tech staff in Naxal.", ne: "नक्सालमा २२० प्रविधि कर्मचारीका लागि दैनिक ताजा खाजा।" },
    image: (canteen as any),
    videoUrl: "https://cdn.coverr.co/videos/coverr-catering-buffet-setup-4827/720p.mp4",
    aspect: "aspect-[16/9]",
    projectSlug: "himalayan-tech-canteen",
  },
  {
    id: "g-4",
    type: "photo",
    category: "canteen",
    title: { en: "Industrial Spec Kitchen & Serving Line", ne: "औद्योगिक मापदण्डको किचन र सर्भिङ लाइन" },
    caption: { en: "HACCP-aligned hygiene kitchen operating 5 days a week.", ne: "हप्ताको ५ दिन सञ्चालन हुने HACCP अनुरूपको सरसफाइयुक्त किचन।" },
    image: (canteenHero as any),
    aspect: "aspect-[4/3]",
    projectSlug: "himalayan-tech-canteen",
  },
  {
    id: "g-5",
    type: "photo",
    category: "events",
    title: { en: "Annapurna Gala Stage & Lighting Production", ne: "अन्नपूर्ण भोज मञ्च र लाइट प्रोडक्सन" },
    caption: { en: "Annual charity fundraiser for 350 donors at Hyatt Regency.", ne: "हयात रिजेन्सीमा ३५० दाताहरूका लागि वार्षिक परोपकारी कोष-संकलन।" },
    image: (festival as any),
    aspect: "aspect-[16/9]",
    projectSlug: "annapurna-foundation-gala-2025",
  },
  {
    id: "g-6",
    type: "photo",
    category: "events",
    title: { en: "VIP Plated Service & Table Layout", ne: "भाइआइपी प्लेटेड सेवा र टेबल लेआउट" },
    caption: { en: "5-course plated dinner coordination with 40-strong brigade.", ne: "४० जनाको टोलीसहित ५-कोर्स प्लेटेड डिनर समन्वय।" },
    image: (eventsHero as any),
    aspect: "aspect-[4/3]",
    projectSlug: "annapurna-foundation-gala-2025",
  },
  {
    id: "g-7",
    type: "photo",
    category: "hospitality",
    title: { en: "Yeti Resorts Pokhara F&B Operations", ne: "यति रिसोर्ट्स पोखरा F&B सञ्चालन" },
    caption: { en: "Outsourced resort dining & banquet management across Pokhara and Chitwan.", ne: "पोखरा र चितवनमा आउटसोर्स रिसोर्ट भोजन तथा ब्यान्क्वेट व्यवस्थापन।" },
    image: (resort as any),
    aspect: "aspect-[16/9]",
    projectSlug: "yeti-resorts-operations",
  },
  {
    id: "g-8",
    type: "photo",
    category: "hospitality",
    title: { en: "Trained Service Brigade & SOP Audits", ne: "प्रशिक्षित सेवा टोली र SOP अडिट" },
    caption: { en: "Uniformed staff training and five-star service standards.", ne: "वर्दीधारी कर्मचारी तालिम र पाँच-तारा सेवा मापदण्ड।" },
    image: (managementHero as any),
    aspect: "aspect-[4/3]",
  },
];
