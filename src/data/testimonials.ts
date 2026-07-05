export type Testimonial = {
  name: string;
  nameNe: string;
  role: { en: string; ne: string };
  quote: { en: string; ne: string };
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Sabina Shrestha",
    nameNe: "सविना श्रेष्ठ",
    role: {
      en: "HR Lead, Himalayan Tech Pvt. Ltd.",
      ne: "एचआर प्रमुख, हिमालयन टेक प्रा. लि.",
    },
    quote: {
      en: "Kiwi has run our office canteen for over a year — fresh, hygienic, and our team genuinely looks forward to lunch.",
      ne: "किवीले हाम्रो कार्यालय क्यान्टिन एक वर्षभन्दा बढीदेखि सञ्चालन गर्दै आएको छ — ताजा, सरसफाइयुक्त र हाम्रो टोली खानाको प्रतीक्षा गर्छ।",
    },
    rating: 5,
  },
  {
    name: "Rohan Karki",
    nameNe: "रोहन कार्की",
    role: { en: "Groom, Lalitpur Wedding 2025", ne: "दुलाहा, ललितपुर विवाह २०८२" },
    quote: {
      en: "From décor to the last bite of dessert, Kiwi handled everything. 600 guests served flawlessly.",
      ne: "सजावटदेखि अन्तिम मिठाईसम्म किवीले सबै सम्हाल्यो। ६०० पाहुनालाई निपुण रूपमा सेवा।",
    },
    rating: 5,
  },
  {
    name: "Pratima Gurung",
    nameNe: "प्रतिमा गुरुङ",
    role: { en: "Director, Annapurna Foundation", ne: "निर्देशक, अन्नपूर्ण फाउन्डेसन" },
    quote: {
      en: "Professional, warm, and detail-obsessed. Our annual gala has never looked better.",
      ne: "व्यावसायिक, न्यानो र विवरणमा ध्यान दिने। हाम्रो वार्षिक समारोह कहिल्यै यति राम्रो भएको थिएन।",
    },
    rating: 5,
  },
  {
    name: "Anil Maharjan",
    nameNe: "अनिल महर्जन",
    role: { en: "Operations Manager, Yeti Resorts", ne: "सञ्चालन प्रबन्धक, यति रिसोर्ट्स" },
    quote: {
      en: "We outsourced kitchen operations to Kiwi — guest satisfaction scores jumped by 18% in one quarter.",
      ne: "हामीले भान्सा सञ्चालन किवीलाई जिम्मा दियौं — एक त्रैमासमै पाहुना सन्तुष्टि अंक १८% बढ्यो।",
    },
    rating: 5,
  },
];
