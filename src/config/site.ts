import type { LocalizedText } from "@/types/booking";

export const SITE_CONFIG = {
  isDemo: true,
  brandName: "Rabbit Service",
  category: {
    en: "Home Maintenance & Property Solutions",
    bn: "মেরামত • রক্ষণাবেক্ষণ • নির্মাণ কারিগরি সেবা",
  } satisfies LocalizedText,
  heading: {
    en: "Complete Home & Property Solutions",
    bn: "আপনার প্রপার্টি, আমাদের সম্পূর্ণ দায়িত্ব",
  } satisfies LocalizedText,
  taglines: [
    "আপনার প্রয়োজনে, আমরা হাজির",
    "Your Home, Our Responsibility",
    "একটি কলেই, সম্পত্তির সকল সমাধান।",
    "One Call. Complete Property Solutions.",
    "Everything Your Home Needs.",
  ],
  demoNotice: {
    bn: "নমুনা মূল্য ও ডেমো প্রোফাইল প্রদর্শিত | মেরামত • রক্ষণাবেক্ষণ • নির্মাণ কারিগরি সেবা | ৫ দিনের ফ্রি সার্ভিস গ্যারান্টি",
    en: "Sample prices & demo profiles shown | Repair • Maintenance • Technical Construction | 5-Day Free Service Guarantee",
  } satisfies LocalizedText,
  // আসল contact details (owner-confirmed)
  contact: {
    isDemo: false,
    phoneDisplay: "+880 18 0585 0980",
    phoneHref: "tel:+8801805850980",
    whatsappDisplay: "+880 18 0585 0981",
    whatsappHref: "https://wa.me/8801805850981",
    facebookHref: "https://facebook.com/rabbitservice.bd",
    instagramHref: "https://www.instagram.com/rabbitservice.bd",
    email: "info@rabbitservice.bd",
    address: {
      bn: "House-11, Road-16, Block-C, Mirpur, Dhaka-1216",
      en: "House-11, Road-16, Block-C, Mirpur, Dhaka-1216",
    } satisfies LocalizedText,
    hours: {
      bn: "প্রতিদিন সকাল ৮টা – রাত ১০টা",
      en: "Daily 8:00 AM – 10:00 PM",
    } satisfies LocalizedText,
    coverageAreas: [
      { bn: "রামপুরা", en: "Rampura" },
      { bn: "বাড্ডা", en: "Badda" },
      { bn: "বনশ্রী", en: "Banasree" },
      { bn: "মিরপুর", en: "Mirpur" },
      { bn: "উত্তরা", en: "Uttara" },
      { bn: "ধানমন্ডি", en: "Dhanmondi" },
      { bn: "গুলশান", en: "Gulshan" },
      { bn: "মোহাম্মদপুর", en: "Mohammadpur" },
      { bn: "হাজী", en: "Hazi" },
      { bn: "খিলগাঁও", en: "Khilgaon" },
    ],
  },
  guarantee: {
    title: {
      bn: "৫ দিনের ফ্রি সার্ভিস গ্যারান্টি",
      en: "5-Day Free Service Guarantee",
    } satisfies LocalizedText,
    summary: {
      bn: "একই সমস্যা পুনরায় দেখা দিলে শর্তসাপেক্ষে ফ্রি লেবার সার্ভিস। সার্ভিস দেওয়ার ৫ দিনের মধ্যে একই সমস্যা আবার দেখা দিলে, দুর্ঘটনা, ভুল ব্যবহার বা বাইরের কোনো ক্ষতি না হলে Rabbit Service বিনামূল্যে পুনরায় সার্ভিস দেবে। টেকনিশিয়ানের শ্রমমূল্য দিতে হবে না।",
      en: "If the same issue recurs within five days of service completion, provided it is not caused by an accident, misuse or external damage, Rabbit Service will provide a follow-up service free of labour charges.",
    } satisfies LocalizedText,
    terms: [
      {
        bn: "কাজের খরচ ফ্রি — টেকনিশিয়ানের শ্রমমূল্য দিতে হবে না।",
        en: "The guarantee covers technician labour charges only.",
      },
      {
        bn: "নতুন পার্টস/মালামালের দাম গ্রাহক দেবে।",
        en: "Any replacement parts or materials required will be charged separately.",
      },
      {
        bn: "যাতায়াত খরচ গ্রাহক বহন করবে।",
        en: "Technician transportation costs will be the customer's responsibility.",
      },
      {
        bn: "শুধু আগের সার্ভিসে ঠিক করা একই সমস্যার জন্য প্রযোজ্য।",
        en: "This guarantee applies only to the same issue reported during the original service.",
      },
      {
        bn: "দুর্ঘটনা, ভুল ব্যবহার বা বাইরের ক্ষতিতে এই গ্যারান্টি প্রযোজ্য নয়।",
        en: "Not applicable to accidents, misuse, or external damage.",
      },
    ],
  },
} as const;
