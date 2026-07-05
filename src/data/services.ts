import canteen from "@/assets/canteen.jpg";
import events from "@/assets/events.jpg";
import management from "@/assets/management.jpg";
import hero from "@/assets/hero-catering.jpg";

export type ServicePackage = {
  name: { en: string; ne: string };
  price: string; // already-formatted, e.g. "Rs. 450"
  unit: "perPerson" | "perMonth" | "perEvent";
  features: { en: string; ne: string }[];
  highlight?: boolean;
};

export type Service = {
  slug: "canteen" | "catering" | "events" | "hospitality";
  title: { en: string; ne: string };
  tagline: { en: string; ne: string };
  description: { en: string; ne: string };
  longDescription: { en: string; ne: string };
  image: string;
  features: { en: string; ne: string }[];
  packages: ServicePackage[];
};

export const services: Service[] = [
  {
    slug: "canteen",
    title: { en: "Corporate Canteen", ne: "कर्पोरेट क्यान्टिन" },
    tagline: {
      en: "Daily nourishment, beautifully served",
      ne: "दैनिक पोषण, सुन्दर सेवा",
    },
    description: {
      en: "End-to-end canteen operations for offices, factories, schools and hospitals — fresh, hygienic, locally inspired meals served on schedule, every day.",
      ne: "कार्यालय, कारखाना, विद्यालय र अस्पतालका लागि सम्पूर्ण क्यान्टिन सञ्चालन — ताजा, सरसफाइयुक्त, स्थानीय स्वादका खाना दैनिक समयमा।",
    },
    longDescription: {
      en: "We design and run on-site canteens that your team genuinely looks forward to. Our chefs build seasonal, balanced menus around your workforce — vegetarian, non-vegetarian, jain, halal — with strict HACCP-aligned hygiene, daily cost reporting and uniformed service staff. From 30-seat office pantries to 1,000-meal industrial canteens, the operation is yours, the headache is ours.",
      ne: "हामी तपाईंको टोलीले मन पराउने अन-साइट क्यान्टिन डिजाइन र सञ्चालन गर्छौं। शाकाहारी, मांसाहारी, जैन, हलाल — मौसमी, सन्तुलित मेनु, कडा सरसफाइ मापदण्ड र वर्दीधारी सेवा कर्मचारी। ३० सिटको अफिस प्यान्ट्रीदेखि १,००० खाना बनाउने औद्योगिक क्यान्टिनसम्म।",
    },
    image: (canteen as any),
    features: [
      { en: "Daily fresh seasonal menus", ne: "दैनिक ताजा मौसमी मेनु" },
      { en: "HACCP-aligned hygiene", ne: "HACCP अनुरूप सरसफाइ" },
      { en: "Veg, non-veg, Jain & halal options", ne: "शाकाहारी, मांसाहारी, जैन र हलाल" },
      { en: "On-site uniformed staff", ne: "अन-साइट वर्दीधारी कर्मचारी" },
      { en: "Transparent monthly billing", ne: "पारदर्शी मासिक बिलिङ" },
      { en: "Weekly menu rotation", ne: "साप्ताहिक मेनु परिवर्तन" },
    ],
    packages: [
      {
        name: { en: "Pantry Plus", ne: "प्यान्ट्री प्लस" },
        price: "Rs. 12,000",
        unit: "perMonth",
        features: [
          { en: "Tea, coffee & snacks all-day", ne: "चिया, कफी र खाजा दिनभरि" },
          { en: "Up to 25 staff", ne: "२५ सम्म कर्मचारी" },
          { en: "1 attendant", ne: "१ सहयोगी" },
        ],
      },
      {
        name: { en: "Daily Lunch", ne: "दैनिक खाना" },
        price: "Rs. 280",
        unit: "perPerson",
        highlight: true,
        features: [
          { en: "Daal, bhaat, tarkari, achar", ne: "दाल, भात, तरकारी, अचार" },
          { en: "Veg & non-veg rotation", ne: "शाकाहारी/मांसाहारी विकल्प" },
          { en: "Onsite cooking & service", ne: "अन-साइट खाना पकाई र सेवा" },
          { en: "Weekly special menu", ne: "साप्ताहिक विशेष मेनु" },
        ],
      },
      {
        name: { en: "Industrial Scale", ne: "औद्योगिक स्केल" },
        price: "Custom",
        unit: "perEvent",
        features: [
          { en: "300+ meals per service", ne: "३००+ खाना प्रति सेवा" },
          { en: "Full kitchen build-out", ne: "पूर्ण किचन सेटअप" },
          { en: "Multi-shift operations", ne: "बहु-शिफ्ट सञ्चालन" },
          { en: "Dedicated site manager", ne: "समर्पित साइट प्रबन्धक" },
        ],
      },
    ],
  },
  {
    slug: "catering",
    title: { en: "Catering Services", ne: "क्याटरिङ सेवा" },
    tagline: {
      en: "From intimate gatherings to grand feasts",
      ne: "सानो भेलादेखि भव्य भोजसम्म",
    },
    description: {
      en: "Bespoke catering for weddings, festivals and corporate occasions. Authentic Nepali, Indian and continental menus tailored to your celebration.",
      ne: "विवाह, चाडपर्व र कर्पोरेट कार्यक्रमका लागि विशेष क्याटरिङ। तपाईंको उत्सवअनुसार नेपाली, भारतीय र महादेशीय मेनु।",
    },
    longDescription: {
      en: "Whether it's a 30-guest engagement or a 1,500-guest wedding, our catering team designs menus around your culture, dietary needs and budget. We bring our own kitchen, live counters, premium tableware and trained service brigade — so your only job is to enjoy the day.",
      ne: "३० पाहुनाको मगनीदेखि १,५०० पाहुनाको विवाहसम्म, हाम्रो क्याटरिङ टोलीले तपाईंको संस्कृति, खानपान र बजेटअनुसार मेनु बनाउँछ। हामी आफ्नै किचन, लाइभ काउन्टर, प्रिमियम भाँडा र प्रशिक्षित सेवा टोली ल्याउँछौं।",
    },
    image: (hero as any),
    features: [
      { en: "Custom multi-cuisine menus", ne: "अनुकूलित बहु-व्यञ्जन मेनु" },
      { en: "Live cooking stations", ne: "लाइभ कुकिङ स्टेसन" },
      { en: "Premium tableware & linen", ne: "प्रिमियम भाँडा र लिनेन" },
      { en: "Trained service brigade", ne: "प्रशिक्षित सेवा टोली" },
      { en: "Tasting sessions", ne: "टेस्टिङ सेसन" },
      { en: "Dietary & cultural compliance", ne: "खानपान र साँस्कृतिक मिलान" },
    ],
    packages: [
      {
        name: { en: "Intimate", ne: "घनिष्ठ" },
        price: "Rs. 950",
        unit: "perPerson",
        features: [
          { en: "Up to 50 guests", ne: "५० सम्म पाहुना" },
          { en: "3-course set menu", ne: "३-कोर्स मेनु" },
          { en: "Standard service staff", ne: "मानक सेवा कर्मचारी" },
        ],
      },
      {
        name: { en: "Signature", ne: "सिग्नेचर" },
        price: "Rs. 1,650",
        unit: "perPerson",
        highlight: true,
        features: [
          { en: "50–500 guests", ne: "५०–५०० पाहुना" },
          { en: "Buffet + 2 live counters", ne: "बफे + २ लाइभ काउन्टर" },
          { en: "Premium tableware", ne: "प्रिमियम भाँडा" },
          { en: "Tasting session included", ne: "टेस्टिङ सेसन समावेश" },
        ],
      },
      {
        name: { en: "Grand", ne: "भव्य" },
        price: "Rs. 2,400",
        unit: "perPerson",
        features: [
          { en: "500+ guests", ne: "५००+ पाहुना" },
          { en: "Custom menu & live stations", ne: "अनुकूलित मेनु र लाइभ काउन्टर" },
          { en: "Dedicated event captain", ne: "समर्पित इभेन्ट क्याप्टेन" },
          { en: "Full beverage service", ne: "पूर्ण पेय सेवा" },
        ],
      },
    ],
  },
  {
    slug: "events",
    title: { en: "Event Management", ne: "कार्यक्रम व्यवस्थापन" },
    tagline: {
      en: "Every detail, beautifully orchestrated",
      ne: "हरेक विवरण, सुन्दर ढंगले",
    },
    description: {
      en: "Complete event planning and execution — venue, décor, catering and coordination — so you can simply enjoy the moment.",
      ne: "पूर्ण कार्यक्रम योजना र कार्यान्वयन — स्थल, सजावट, क्याटरिङ र समन्वय — तपाईंले मात्र क्षण रमाइलो गर्नुहोस्।",
    },
    longDescription: {
      en: "Weddings, anniversaries, festivals, product launches and conferences — we run them end-to-end. One contract, one point of contact, every detail covered: venue scouting, theme design, sound and lighting, photography liaison, guest management and on-the-day coordination.",
      ne: "विवाह, वार्षिकोत्सव, चाडपर्व, उत्पादन लन्च र सम्मेलन — सबै हामी सम्हाल्छौं। एउटा सम्झौता, एक सम्पर्क बिन्दु, हरेक विवरणको ख्याल: स्थल छनोट, थिम डिजाइन, साउन्ड-लाइट, फोटो समन्वय, पाहुना व्यवस्थापन।",
    },
    image: (events as any),
    features: [
      { en: "Venue sourcing & décor", ne: "स्थल र सजावट" },
      { en: "Sound, lighting & AV", ne: "साउन्ड, लाइट र एभी" },
      { en: "Logistics & coordination", ne: "लोजिस्टिक र समन्वय" },
      { en: "Guest & RSVP management", ne: "पाहुना र RSVP व्यवस्थापन" },
      { en: "Photography & videography liaison", ne: "फोटो र भिडियो समन्वय" },
      { en: "On-the-day event captain", ne: "कार्यक्रम दिनको क्याप्टेन" },
    ],
    packages: [
      {
        name: { en: "Day-of Coordination", ne: "दिनको समन्वय" },
        price: "Rs. 75,000",
        unit: "perEvent",
        features: [
          { en: "On-site event captain", ne: "अन-साइट क्याप्टेन" },
          { en: "Vendor coordination", ne: "विक्रेता समन्वय" },
          { en: "Run-of-show timeline", ne: "कार्यक्रम तालिका" },
        ],
      },
      {
        name: { en: "Full Planning", ne: "पूर्ण योजना" },
        price: "Rs. 250,000",
        unit: "perEvent",
        highlight: true,
        features: [
          { en: "Theme & décor design", ne: "थिम र सजावट" },
          { en: "Vendor sourcing", ne: "विक्रेता छनोट" },
          { en: "RSVP & guest management", ne: "RSVP र पाहुना व्यवस्थापन" },
          { en: "Sound, light & stage", ne: "साउन्ड, लाइट, मञ्च" },
        ],
      },
      {
        name: { en: "Signature Production", ne: "सिग्नेचर प्रोडक्सन" },
        price: "Custom",
        unit: "perEvent",
        features: [
          { en: "Concept-to-execution", ne: "अवधारणादेखि कार्यान्वयन" },
          { en: "Multi-day, multi-venue", ne: "बहु-दिन, बहु-स्थल" },
          { en: "Celebrity / talent liaison", ne: "सेलिब्रिटी समन्वय" },
          { en: "Dedicated planner team", ne: "समर्पित योजनाकार टोली" },
        ],
      },
    ],
  },
  {
    slug: "hospitality",
    title: { en: "Hospitality Management", ne: "आतिथ्य व्यवस्थापन" },
    tagline: {
      en: "Operational excellence, end to end",
      ne: "सञ्चालनमा उत्कृष्टता",
    },
    description: {
      en: "Outsourced hospitality management for hotels, resorts and offices — staffing, training, kitchen operations and guest experience design.",
      ne: "होटल, रिसोर्ट र कार्यालयका लागि आउटसोर्स आतिथ्य व्यवस्थापन — कर्मचारी, तालिम, भान्सा सञ्चालन र पाहुना अनुभव।",
    },
    longDescription: {
      en: "We step in as your operating partner — recruiting, training and managing front-of-house and kitchen teams, designing SOPs, running quality audits and lifting guest satisfaction scores. Ideal for new properties launching service or established teams looking to professionalise.",
      ne: "हामी सञ्चालन साझेदारका रूपमा टोली भर्ती, तालिम र व्यवस्थापन गर्छौं — SOP डिजाइन, गुणस्तर अडिट र पाहुना सन्तुष्टि वृद्धि। नयाँ सम्पत्ति वा अनुभवी टोली दुवैका लागि उपयुक्त।",
    },
    image: (management as any),
    features: [
      { en: "Staff recruitment & training", ne: "कर्मचारी भर्ती र तालिम" },
      { en: "SOP & playbook design", ne: "SOP डिजाइन" },
      { en: "Kitchen & F&B operations", ne: "किचन तथा F&B सञ्चालन" },
      { en: "Quality audits & secret guest", ne: "गुणस्तर अडिट" },
      { en: "Guest experience design", ne: "पाहुना अनुभव डिजाइन" },
      { en: "Cost & inventory control", ne: "लागत र इन्भेन्ट्री नियन्त्रण" },
    ],
    packages: [
      {
        name: { en: "Audit & Advisory", ne: "अडिट र परामर्श" },
        price: "Rs. 150,000",
        unit: "perEvent",
        features: [
          { en: "Operations diagnostic", ne: "सञ्चालन निदान" },
          { en: "SOP playbook", ne: "SOP प्लेबुक" },
          { en: "Staff training plan", ne: "कर्मचारी तालिम योजना" },
        ],
      },
      {
        name: { en: "Operations Partner", ne: "सञ्चालन साझेदार" },
        price: "Rs. 300,000",
        unit: "perMonth",
        highlight: true,
        features: [
          { en: "On-site operations lead", ne: "अन-साइट सञ्चालन प्रमुख" },
          { en: "Hiring & training", ne: "भर्ती र तालिम" },
          { en: "Monthly quality audits", ne: "मासिक गुणस्तर अडिट" },
          { en: "Vendor management", ne: "विक्रेता व्यवस्थापन" },
        ],
      },
      {
        name: { en: "Full Outsource", ne: "पूर्ण आउटसोर्स" },
        price: "Custom",
        unit: "perMonth",
        features: [
          { en: "We run the whole operation", ne: "सम्पूर्ण सञ्चालन हामी" },
          { en: "P&L accountability", ne: "P&L जिम्मेवारी" },
          { en: "Quarterly business reviews", ne: "त्रैमासिक व्यवसाय समीक्षा" },
          { en: "Brand-aligned guest experience", ne: "ब्रान्ड-संग मेल खाने अनुभव" },
        ],
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
