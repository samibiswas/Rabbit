"use client";

import Image from "next/image";
import {
  ArrowRight,
  CalendarCheck,
  ClipboardCheck,
  Phone,
  SearchCheck,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";
import { CoverageMapSection } from "@/components/home/CoverageMapSection";
import HeroCarBackground from "@/components/home/HeroCarBackground";
import { HomeTeamSection } from "@/components/home/HomeTeamSection";
import { QuickCategoryStrip } from "@/components/home/QuickCategoryStrip";
import { QuickFilterBar } from "@/components/home/QuickFilterBar";
import { ServiceCard } from "@/components/services/ServiceCard";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { RabbitButtonLink } from "@/components/ui/RabbitButton";
import { SectionCta } from "@/components/ui/SectionCta";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { SERVICE_CATEGORIES, SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { toBnDigits } from "@/lib/numerals";

export default function HomePage() {
  const { locale, t, pick } = useI18n();
  const fmtNum = (val: string | number) => (locale === "bn" ? toBnDigits(val) : String(val));
  const popularServices = SERVICES.filter((s) => s.popular).slice(0, 6);

  const faqs: FaqItem[] = [
    {
      q: {
        bn: "র‍্যাবিট সার্ভিসে (Rabbit Service) কী কী সেবা পাওয়া যায়?",
        en: "What services does Rabbit Service provide?",
      },
      a: {
        bn: "আমরা আবাসিক, কমার্শিয়াল ও নতুন নির্মিত প্রপার্টির জন্য এসি, ফ্রিজ, ইলেকট্রিক্যাল, প্লাম্বিং, গ্যাস স্টোভ, লক, গ্লাস, স্যানিটারি, ওয়াটার পিউরিফায়ার, ক্লিনিং, রিলোকেশন, পেইন্টিং, ইন্টেরিয়র ও কনস্ট্রাকশন টেকনিক্যাল সেবা প্রদান করি।",
        en: "We provide AC, refrigerator, electrical, plumbing, gas stove, door lock, glass, sanitary, water purifier, cleaning, relocation, painting, interior, and construction-related technical services.",
      },
    },
    {
      q: {
        bn: "৫ দিনের ফ্রি সার্ভিস গ্যারান্টি কীভাবে কাজ করে?",
        en: "How does the 5-Day Free Service Guarantee work?",
      },
      a: SITE_CONFIG.guarantee.summary,
    },
    {
      q: {
        bn: "বুকিং করার পর কীভাবে কাজের অগ্রগতি দেখব?",
        en: "How can I track my booking status after submitting?",
      },
      a: {
        bn: "বুকিং সফল হলে আপনি একটি ইউনিক বুকিং আইডি পাবেন। 'বুকিং ট্র্যাক' পেজে গিয়ে আপনার বুকিং আইডি ও মোবাইল নম্বর দিয়ে রিয়েল-টাইম স্ট্যাটাস টাইমলাইন দেখতে পারবেন।",
        en: "After submitting a booking, you receive a unique Booking ID. Visit the Track Booking page and enter your Booking ID and mobile number to view your status timeline.",
      },
    },
    {
      q: {
        bn: "নতুন নির্মাণাধীন বা কমার্শিয়াল প্রজেক্টের জন্য কি কাজ নেওয়া হয়?",
        en: "Do you handle new construction and commercial property projects?",
      },
      a: {
        bn: "হ্যাঁ, আমাদের 'নিউ কনস্ট্রাকশন ও ইন্সটলেশন' এবং 'প্রপার্টি মেইনটেন্যান্স ও সাপোর্ট' সেগমেন্টের মাধ্যমে সম্পূর্ণ ইলেকট্রিক্যাল, প্লাম্বিং, থাই অ্যালুমিনিয়াম, গ্লাস ও ইন্টেরিয়র ফিনিশিং কাজ করা হয়।",
        en: "Yes. Through our New Construction & Installation and Property Maintenance segments, we handle full building wiring, plumbing, Thai aluminium, glass, and interior finishing.",
      },
    },
    {
      q: {
        bn: "কাজের খরচ কীভাবে নির্ধারণ করা হয়?",
        en: "How is service pricing determined?",
      },
      a: {
        bn: "কাজের ধরন, পরিধি এবং প্রয়োজনীয় যন্ত্রাংশ অনুযায়ী চূড়ান্ত মূল্য নির্ধারিত হয়। কাজ শুরুর আগেই আমাদের টেকনিক্যাল টিম পরিষ্কার ধারণা দিয়ে থাকে।",
        en: "Final pricing depends on work scope, complexity, and required parts/materials. Our operations team communicates clearly before work begins.",
      },
    },
  ];

  const howItWorks = [
    {
      step: "01",
      icon: CalendarCheck,
      title: { bn: "অনলাইনে বুকিং দিন", en: "Submit Request" },
      desc: {
        bn: "৩টি সহজ ধাপে প্রপার্টির ধরন, সার্ভিস ও ঠিকানা জমা দিন।",
        en: "Choose property type, service, and address in 3 quick steps.",
      },
    },
    {
      step: "02",
      icon: ClipboardCheck,
      title: { bn: "টিম পর্যালোচনা", en: "Operations Review" },
      desc: {
        bn: "আমাদের টিম যাচাই করে ইউনিক বুকিং আইডিসহ সময় নিশ্চিত করে।",
        en: "Our team reviews your request and confirms scheduling.",
      },
    },
    {
      step: "03",
      icon: Wrench,
      title: { bn: "দক্ষ কারিগরের সেবা", en: "Expert Execution" },
      desc: {
        bn: "অভিজ্ঞ টেকনিশিয়ান আপনার প্রপার্টিতে গিয়ে কাজ সম্পন্ন করেন।",
        en: "Skilled specialists complete the job cleanly and safely.",
      },
    },
    {
      step: "04",
      icon: ShieldCheck,
      title: { bn: "৫ দিনের গ্যারান্টি", en: "5-Day Guarantee" },
      desc: {
        bn: "একই সমস্যায় শর্তসাপেক্ষে ৫ দিনের ফ্রি লেবার ফলো-আপ সুরক্ষা।",
        en: "Protected by our 5-day labour-only follow-up guarantee.",
      },
    },
  ];

  return (
    <div>
      {/* 1. Hero Banner with Integrated Animated Background Scene */}
      <section id="home-hero" className="hcb-hero py-3 sm:py-24">
        <HeroCarBackground logoSrc="/images/logo-icon.jpeg" />

        <div className="hcb-content mx-auto mt-1 max-w-7xl px-4 sm:px-6 lg:mt-0 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="font-display text-3xl leading-tight font-bold tracking-tight text-[#15181e] sm:text-5xl sm:leading-[1.15]">
              {t.home.heroTitle}
            </h1>

            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#5a6470] sm:mt-4 sm:line-clamp-none sm:text-lg">
              {t.home.heroSubtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
              <RabbitButtonLink href="/booking" icon={CalendarCheck}>
                {t.home.heroCtaPrimary}
              </RabbitButtonLink>
              <RabbitButtonLink
                href="/services"
                icon={Wrench}
                variant="outline"
                className="!border-[#d8d2e6] !bg-white/70 !text-[#2e2a4a] backdrop-blur-xs hover:!bg-white"
              >
                {t.home.viewAllServices}
              </RabbitButtonLink>
            </div>

            <div className="mt-10 hidden max-w-lg grid-cols-3 gap-6 border-t border-[#e3ddd2] pt-6 sm:grid">
              <div>
                <p className="font-display text-2xl font-bold text-[#7a5ce0]">
                  {fmtNum("21+")}
                </p>
                <p className="text-xs text-[#5a6470]">
                  {pick({ bn: "বিশেষায়িত সার্ভিস", en: "Core Services" })}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#7a5ce0]">
                  {locale === "bn" ? "৫ দিন" : "5 Days"}
                </p>
                <p className="text-xs text-[#5a6470]">
                  {pick({ bn: "ফ্রি সার্ভিস গ্যারান্টি", en: "Service Guarantee" })}
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#7a5ce0]">
                  {fmtNum("3")}
                </p>
                <p className="text-xs text-[#5a6470]">
                  {pick({ bn: "প্রপার্টি সেগমেন্ট", en: "Property Segments" })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Filter Bar directly below Hero */}
      <QuickFilterBar />

      {/* 3. Quick Category Icon Strip directly below Filter Bar */}
      <QuickCategoryStrip />

      {/* 4. Single 5-Day Free Service Guarantee Highlight */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#7a5ce0]/20 bg-linear-to-r from-[var(--bg-surface)] via-[var(--bg-subtle)]/70 to-[var(--bg-surface)] p-5 shadow-sm sm:p-7">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#7a5ce0] text-white shadow-md shadow-[#7a5ce0]/25">
                <ShieldCheck className="h-7 w-7" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#7a5ce0]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#7a5ce0] dark:bg-violet-500/20 dark:text-violet-300">
                    {pick({ bn: "সার্ভিস সুরক্ষা", en: "Service Protection" })}
                  </span>
                </div>
                <h2 className="font-display mt-1.5 text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  {t.home.trust1Title}
                </h2>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
                  {t.home.trust1Desc}
                </p>
              </div>
            </div>

            <RabbitButtonLink
              href="/about#guarantee"
              icon={ArrowRight}
              variant="outline"
              className="shrink-0 !rounded-xl !px-4 !py-2.5 text-xs"
            >
              {t.common.learnMore}
            </RabbitButtonLink>
          </div>
        </div>
      </section>

      {/* 5. Popular Services Showcase (Full-card clickable layout matching reference) */}
      <section className="bg-[var(--bg-subtle)]/50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#7a5ce0] uppercase dark:text-violet-300">
                {t.home.popularEyebrow}
              </p>
              <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {t.home.popularTitle}
              </h2>
            </div>
            <RabbitButtonLink href="/services" icon={ArrowRight} variant="outline" className="!py-2 !text-xs">
              {t.home.viewAllServices}
            </RabbitButtonLink>
          </div>

          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
            {popularServices.map((service) => (
              <div key={service.slug} className="w-[82vw] shrink-0 snap-center sm:w-auto">
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Core Categories (No Property Type tab, clean cards with title, description & CTA) */}
      <section className="bg-[var(--bg-warm)] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold tracking-wider text-[#7a5ce0] uppercase dark:text-violet-300">
              {t.home.categoriesEyebrow}
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {t.home.categoriesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {SERVICE_CATEGORIES.map((cat, i) => (
              <div
                key={cat.id}
                className="flex flex-col justify-between rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#7a5ce0]/40 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--bg-subtle)] text-[#7a5ce0] dark:text-violet-300">
                      <ServiceIcon name={cat.iconName} className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-[#232838] px-3 py-1 text-xs font-semibold text-white">
                      {fmtNum(cat.code)}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-xl font-bold text-[var(--text-primary)]">
                    {pick(cat.title)}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {pick(cat.description)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {SERVICES.filter((sv) => sv.categoryId === cat.id)
                      .slice(0, 5)
                      .map((sv) => (
                        <span key={sv.slug} className="rounded-full bg-[#7a5ce0]/10 px-2.5 py-1 text-[11px] font-semibold text-[#6848c8] dark:text-violet-200">
                          {pick(sv.title)}
                        </span>
                      ))}
                  </div>
                </div>

                <div className="mt-6">
                  <RabbitButtonLink
                    href={`/services?property=${["residential", "commercial", "new-construction"][i]}`}
                    icon={ArrowRight}
                    className="w-full !text-xs"
                  >
                    {pick({
                      bn: `${pick(cat.title).split(" (")[0]} সার্ভিসগুলো দেখুন`,
                      en: `View ${pick(cat.title)} Services`,
                    })}
                  </RabbitButtonLink>
                </div>
              </div>
            ))}
          </div>
        </div>
        <SectionCta />
      </section>

      {/* 8. How It Works (Compact 2x2 on mobile) */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-6 text-center sm:mb-8">
          <p className="text-xs font-bold tracking-wider text-[#7a5ce0] uppercase dark:text-violet-300">
            {t.servicesPage.workProcessTitle}
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {pick({
              bn: "৪টি সহজ ধাপে নির্ভরযোগ্য সার্ভিস",
              en: "Reliable Service in 4 Simple Steps",
            })}
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {howItWorks.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-3.5 shadow-xs sm:rounded-3xl sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7a5ce0]/10 text-[#7a5ce0] sm:h-11 sm:w-11 sm:rounded-2xl dark:text-violet-300">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <span className="font-display text-base font-bold text-[#7a5ce0]/40 sm:text-xl dark:text-violet-400/40">
                    {fmtNum(item.step)}
                  </span>
                </div>
                <h3 className="font-display mt-2.5 text-sm font-bold text-[var(--text-primary)] sm:mt-4 sm:text-base">
                  {pick(item.title)}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[var(--text-muted)] sm:mt-1.5 sm:line-clamp-none sm:text-xs">
                  {pick(item.desc)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. Home Team Section */}
      <HomeTeamSection />
      <SectionCta />

      {/* 10. 5-Day Guarantee Spotlight */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[#232838] text-white lg:grid-cols-12">
          <div className="p-7 sm:p-10 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-violet-500/20 px-3.5 py-1 text-xs font-semibold text-violet-300">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              {pick(SITE_CONFIG.guarantee.title)}
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold sm:text-3xl">
              {t.home.guaranteeHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {pick(SITE_CONFIG.guarantee.summary)}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <RabbitButtonLink href="/about#guarantee" icon={ShieldCheck}>
                {t.common.learnMore}
              </RabbitButtonLink>
              <RabbitButtonLink href="/track-booking" icon={SearchCheck} variant="outline">
                {t.nav.trackBooking}
              </RabbitButtonLink>
            </div>
          </div>

          <div className="h-64 lg:col-span-5 lg:h-full">
            <Image
              src="/images/service-electrical-plumbing.jpg"
              alt="Rabbit Service technical team working safely"
              width={800}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 11. Interactive Coverage Area + Map Section */}
      <CoverageMapSection />

      {/* 12. Animated FAQ Section */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold tracking-wider text-[#7a5ce0] uppercase dark:text-violet-300">
            {t.home.faqEyebrow}
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            {t.home.faqTitle}
          </h2>
        </div>

        <FaqAccordion items={faqs} />
      </section>

      {/* 13. Bottom Conversion CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#232838] bg-linear-to-r from-[#232838] via-[#2E2A4A] to-[#232838] px-6 py-12 text-center text-white sm:px-12">
          <p className="text-xs font-semibold tracking-wider text-violet-300 uppercase">
            One Call. Complete Property Solutions.
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
            {t.home.bottomCtaTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            {t.home.bottomCtaSubtitle}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <RabbitButtonLink href="/booking" icon={CalendarCheck}>
              {t.home.heroCtaPrimary}
            </RabbitButtonLink>
            <a href={SITE_CONFIG.contact.phoneHref} className="rabbit-btn-outline text-sm">
              <Phone className="rabbit-btn-icon h-4 w-4 text-[#7a5ce0]" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 14. Become a Technician & Technician Portal Section (Bottom of page) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#7a5ce0]/25 bg-linear-to-br from-[#232838] via-[#2E2A4A] to-[#3D3570] p-7 text-white shadow-xl sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-violet-500/20 px-3.5 py-1 text-xs font-semibold text-violet-300">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                {pick({ bn: "টেকনিশিয়ান পার্টনারশিপ", en: "Technician Partnership" })}
              </span>
              <h2 className="font-display mt-3 text-2xl font-bold sm:text-3xl">
                {pick({
                  bn: "আপনি কি দক্ষ টেকনিশিয়ান? র‍্যাবিট সার্ভিসে যোগ দিন",
                  en: "Are You a Skilled Technician? Join Rabbit Service",
                })}
              </h2>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300">
                {pick({
                  bn: "এসি, ফ্রিজ, ইলেকট্রিক্যাল, প্লাম্বিং, গ্যাস, লক, গ্লাস, পেইন্টিং বা কনস্ট্রাকশন কাজে দক্ষ হলে আজই আবেদন করুন। আপনার নিজের টেকনিশিয়ান পোর্টাল থেকে সব কাজ, শিডিউল ও আয় ম্যানেজ করুন।",
                  en: "If you are skilled in AC, fridge, electrical, plumbing, gas, lock, glass, painting, or construction work, apply today and manage your jobs, schedule, and earnings from your Technician Portal.",
                })}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <RabbitButtonLink href="/technician/apply" icon={Wrench}>
                  {pick({ bn: "Become a Technician", en: "Become a Technician" })}
                </RabbitButtonLink>
                <RabbitButtonLink
                  href="/technician"
                  icon={ArrowRight}
                  variant="outline"
                  className="!border-white/25 !bg-white/10 !text-white backdrop-blur-xs hover:!bg-white/20"
                >
                  {pick({ bn: "টেকনিশিয়ান পোর্টাল", en: "Technician Portal" })}
                </RabbitButtonLink>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
              {[
                {
                  bn: "নিয়মিত ভেরিফাইড কাজের সুযোগ",
                  en: "Consistent Verified Job Requests",
                },
                {
                  bn: "নিজস্ব টেকনিশিয়ান ড্যাশবোর্ড ও শিডিউল",
                  en: "Dedicated Portal & Schedule Control",
                },
                {
                  bn: "স্বচ্ছ পেমেন্ট ও কাজের রেকর্ড",
                  en: "Transparent Payouts & Work History",
                },
              ].map((perk, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-medium text-slate-200 backdrop-blur-xs"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-violet-400" />
                  <span>{pick(perk)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
