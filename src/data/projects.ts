import wedding from "@/assets/project-wedding.jpg";
import canteen from "@/assets/project-canteen.jpg";
import festival from "@/assets/project-festival.jpg";
import resort from "@/assets/project-resort.jpg";

export type ProjectStatus = "running" | "completed";

export type Project = {
  slug: string;
  title: { en: string; ne: string };
  client: string;
  location: string;
  year: string;
  status: ProjectStatus;
  category: { en: string; ne: string };
  image: string;
  summary: { en: string; ne: string };
  scope: { en: string; ne: string }[];
  description: { en: string; ne: string };
};

export const projects: Project[] = [
  {
    slug: "shrestha-wedding-2025",
    title: { en: "Shrestha Wedding · 600 Guests", ne: "श्रेष्ठ विवाह · ६०० पाहुना" },
    client: "Shrestha Family",
    location: "Soaltee Crowne Plaza, Kathmandu",
    year: "2025",
    status: "completed",
    category: { en: "Catering & Events", ne: "क्याटरिङ र कार्यक्रम" },
    image: (wedding as any),
    summary: {
      en: "Three-day wedding production for 600 guests — décor, catering, and full coordination.",
      ne: "६०० पाहुनाका लागि तीन-दिने विवाह — सजावट, क्याटरिङ र पूर्ण समन्वय।",
    },
    scope: [
      { en: "Mehendi, sangeet & reception", ne: "मेहन्दी, सङ्गीत र रिसेप्सन" },
      { en: "5 live food counters", ne: "५ लाइभ खाना काउन्टर" },
      { en: "Floral & lighting design", ne: "फूल र लाइट डिजाइन" },
      { en: "Guest management & RSVP", ne: "पाहुना व्यवस्थापन" },
    ],
    description: {
      en: "A three-day celebration with bespoke mandap design, fusion menus across Nepali, Indian and continental cuisines, and a 40-strong service brigade. Delivered on schedule with zero complaints across 600 guests.",
      ne: "तीन दिनको उत्सव — विशेष मण्डप डिजाइन, नेपाली, भारतीय र महादेशीय मेनु, ४० जनाको सेवा टोली। ६०० पाहुनालाई समयमै र शून्य गुनासोसहित।",
    },
  },
  {
    slug: "himalayan-tech-canteen",
    title: { en: "Himalayan Tech HQ Canteen", ne: "हिमालयन टेक मुख्य कार्यालय क्यान्टिन" },
    client: "Himalayan Tech Pvt. Ltd.",
    location: "Naxal, Kathmandu",
    year: "2024 – ongoing",
    status: "running",
    category: { en: "Corporate Canteen", ne: "कर्पोरेट क्यान्टिन" },
    image: (canteen as any),
    summary: {
      en: "Daily fresh lunch for 220 staff with weekly menu rotation and on-site team of six.",
      ne: "२२० कर्मचारीका लागि दैनिक ताजा खाना, साप्ताहिक मेनु परिवर्तन र ६ जनाको टोली।",
    },
    scope: [
      { en: "Lunch service Mon–Fri", ne: "सोम–शुक्र खाना सेवा" },
      { en: "All-day tea & coffee", ne: "दिनभरि चिया कफी" },
      { en: "Monthly menu planning", ne: "मासिक मेनु योजना" },
      { en: "HACCP-aligned kitchen", ne: "HACCP किचन" },
    ],
    description: {
      en: "Operating since mid-2024 with a 96% staff satisfaction score. We rebuilt their pantry to industrial spec and now serve 220 lunches daily with a six-person on-site team.",
      ne: "२०८१ मध्यदेखि सञ्चालनमा, ९६% कर्मचारी सन्तुष्टि। प्यान्ट्री पुनः निर्माण र दैनिक २२० खाना सेवा।",
    },
  },
  {
    slug: "annapurna-foundation-gala-2025",
    title: { en: "Annapurna Foundation Annual Gala", ne: "अन्नपूर्ण फाउन्डेसन वार्षिक भोज" },
    client: "Annapurna Foundation",
    location: "Hyatt Regency, Kathmandu",
    year: "2025",
    status: "completed",
    category: { en: "Event Management", ne: "कार्यक्रम व्यवस्थापन" },
    image: (festival as any),
    summary: {
      en: "Charity gala for 350 donors — themed décor, plated dinner and live auction logistics.",
      ne: "३५० दाताका लागि भोज — थिमयुक्त सजावट, प्लेटेड डिनर र लिलाम लोजिस्टिक।",
    },
    scope: [
      { en: "Stage & AV production", ne: "मञ्च र एभी" },
      { en: "5-course plated dinner", ne: "५-कोर्स प्लेटेड डिनर" },
      { en: "Auction & donation flow", ne: "लिलाम र दान प्रवाह" },
      { en: "Press & VIP management", ne: "मिडिया र VIP व्यवस्थापन" },
    ],
    description: {
      en: "End-to-end production of the foundation's flagship fundraiser — raised 1.4× the previous year's total. Full creative direction, stage build, plated service and donor management.",
      ne: "फाउन्डेसनको मुख्य कोष-संकलन कार्यक्रम — अघिल्लो वर्षको १.४ गुणा उठायो। पूर्ण सिर्जनात्मक नेतृत्व र सेवा।",
    },
  },
  {
    slug: "yeti-resorts-operations",
    title: { en: "Yeti Resorts F&B Outsourcing", ne: "यति रिसोर्ट्स F&B आउटसोर्स" },
    client: "Yeti Resorts",
    location: "Pokhara & Chitwan",
    year: "2024 – ongoing",
    status: "running",
    category: { en: "Hospitality Management", ne: "आतिथ्य व्यवस्थापन" },
    image: (resort as any),
    summary: {
      en: "Operating partner for two resort properties — F&B operations, training and quality audits.",
      ne: "दुई रिसोर्टका लागि सञ्चालन साझेदार — F&B सञ्चालन, तालिम र गुणस्तर अडिट।",
    },
    scope: [
      { en: "Restaurant & banquet operations", ne: "रेस्टुरेन्ट र भोज सञ्चालन" },
      { en: "Staff training programmes", ne: "कर्मचारी तालिम" },
      { en: "Monthly quality audits", ne: "मासिक गुणस्तर अडिट" },
      { en: "Menu engineering", ne: "मेनु इन्जिनियरिङ" },
    ],
    description: {
      en: "Since taking over F&B operations, guest satisfaction has improved 18% and food cost is down 9%. We manage 60+ team members across two locations.",
      ne: "F&B सञ्चालन सम्हालेदेखि पाहुना सन्तुष्टि १८% बढ्यो र खाना लागत ९% घट्यो। दुई स्थानमा ६०+ टोली व्यवस्थापन।",
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
