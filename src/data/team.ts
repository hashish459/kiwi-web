import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";

export const team = [
  {
    name: "Bibek Adhikari",
    nameNe: "विवेक अधिकारी",
    role: { en: "Founder & Managing Director", ne: "संस्थापक तथा प्रबन्ध निर्देशक" },
    bio: {
      en: "A decade in hotel operations across Kathmandu and Pokhara. Bibek leads vision and client partnerships.",
      ne: "काठमाडौं र पोखराका होटल सञ्चालनमा एक दशक अनुभव। विवेकले दृष्टिकोण र ग्राहक साझेदारी नेतृत्व गर्छन्।",
    },
    image: (t1 as any),
  },
  {
    name: "Sneha Tamang",
    nameNe: "स्नेहा तामाङ",
    role: { en: "Director of Operations", ne: "सञ्चालन निर्देशक" },
    bio: {
      en: "Master logistician — Sneha turns multi-venue events and 5,000-meal canteens into smooth daily routines.",
      ne: "विशेषज्ञ व्यवस्थापक — स्नेहाले बहु-स्थल कार्यक्रम र ठूला क्यान्टिनलाई सहज दैनिकीमा परिणत गर्छिन्।",
    },
    image: (t2 as any),
  },
  {
    name: "Chef Manish Rai",
    nameNe: "चेफ मनिष राई",
    role: { en: "Executive Chef", ne: "कार्यकारी चेफ" },
    bio: {
      en: "Trained in Bangkok and Mumbai, Manish blends Nepali tradition with modern technique across every menu.",
      ne: "बैंकक र मुम्बईमा प्रशिक्षित मनिषले हरेक मेनुमा नेपाली परम्परा र आधुनिक प्रविधि जोड्छन्।",
    },
    image: (t3 as any),
  },
];
