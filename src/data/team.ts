import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";

export const team = [
  {
    name: "Mrs. M. Karki",
    nameNe: "श्रीमती एम. कार्की",
    role: { en: "Chairperson", ne: "अध्यक्ष" },
    bio: {
      en: "A decade in hotel operations across Kathmandu and Pokhara. Mrs. Karki leads vision and client partnerships.",
      ne: "काठमाडौं र पोखराका होटल सञ्चालनमा एक दशक अनुभव। श्रीमती कार्कीले दृष्टिकोण र ग्राहक साझेदारी नेतृत्व गर्छिन्।",
    },
    image: (t1 as any),
  },
  {
    name: "Mr. Dinesh J. Thapa",
    nameNe: "श्री. दिनेश ज. थापा",
    role: { en: "Managing Director", ne: "प्रबन्ध निर्देशक" },
    bio: {
      en: "Master logistician — Dinesh turns multi-venue events and 5,000-meal canteens into smooth daily routines.",
      ne: "विशेषज्ञ व्यवस्थापक — दिनेशले बहु-स्थल कार्यक्रम र ठूला क्यान्टिनलाई सहज दैनिकीमा परिणत गर्छन्।",
    },
    image: (t2 as any),
  },
  {
    name: "Mr. Dinesh Katwal",
    nameNe: "श्री. दिनेश कटुवाल",
    role: { en: "Managing Director", ne: "कार्यकारी निर्देशक" },
    bio: {
      en: "Trained in Bangkok and Mumbai, Dinesh blends Nepali tradition with modern technique across every menu.",
      ne: "बैंकक र मुम्बईमा प्रशिक्षित दिनेशले हरेक मेनुमा नेपाली परम्परा र आधुनिक प्रविधि जोड्छन्।",
    },
    image: (t3 as any),
  },
];
