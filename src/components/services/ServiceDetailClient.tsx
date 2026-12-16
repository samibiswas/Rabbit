"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Phone, ShieldCheck } from "lucide-react";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { getCategoryById, SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import type { ServiceItem } from "@/types/booking";

export function ServiceDetailClient({ service }: { service: ServiceItem }) {
  const { t, pick } = useI18n();
  const category = getCategoryById(service.categoryId);
  const related = SERVICES.filter(
    (s) => s.categoryId === service.categoryId && s.slug !== service.slug
  ).slice(0, 3);

  const steps = [
    {
      num: "01",
      title: { bn: "বুকিং সাবমিট", en: "Submit Booking" },
      desc: {
        bn: "অনলাইনে আপনার প্রপার্টি ও সমস্যার তথ্য দিন।",
        en: "Share your property and issue details online.",
      },
    },
    {
      num: "02",
      title: { bn: "পর্যালোচনা ও চূড়ান্তকরণ", en: "Review & Confirmation" },
      desc: {
        bn: "অপারেশন টিম যাচাই করে সময় নির্ধারণ করবে।",
        en: "Our operations team reviews and confirms scheduling.",
      },
    },
    {
      num: "03",
      title: { bn: "সুরক্ষিত কাজ সম্পন্ন", en: "Service Execution" },
      desc: {
        bn: "দক্ষ টেকনিশিয়ানের মাধ্যমে মানসম্মত কাজ সম্পন্ন।",
        en: "Skilled technicians complete the requested work.",
      },
    },
    {
      num: "04",
      title: { bn: "৫ দিনের গ্যারান্টি", en: "5-Day Guarantee" },
      desc: {
        bn: "শর্তসাপেক্ষে ৫ দিনের ফ্রি লেবার ফলো-আপ সুরক্ষা।",
        en: "5-day labour-only follow-up protection (T&Cs apply).",
      },
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
        <Link href="/" className="hover:text-[#6D4FC2]">
          {t.nav.home}
        </Link>
        <span>/</span>
        <Link href="/services" className="hover:text-[#6D4FC2]">
          {t.nav.services}
        </Link>
        {category && (
          <>
            <span>/</span>
            <span>{pick(category.title)}</span>
          </>
        )}
        <span>/</span>
        <span className="font-semibold text-[var(--text-primary)]">{pick(service.title)}</span>
      </nav>

      {/* Hero Card */}
      <section className="rounded-3xl border border-[var(--border-color)] bg-[var(--bg-subtle)] bg-linear-to-br from-[var(--bg-subtle)] to-[var(--bg-surface)] p-6 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {category && (
                <span className="rounded-full bg-[#6D4FC2] px-3 py-1 text-xs font-semibold text-white">
                  {pick(category.title)}
                </span>
              )}
              {service.propertyTypes.map((pt) => (
                <span
                  key={pt}
                  className="rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]"
                >
                  {t.propertyTypes[pt]}
                </span>
              ))}
            </div>

            <h1 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-4xl">
              {pick(service.title)}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {pick(service.shortDescription)}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
              <span className="font-bold text-[#6D4FC2] dark:text-violet-300">
                {t.common.startingFrom} {service.demoStartingPriceBdt}{" "}
                {SITE_CONFIG.isDemo ? t.common.demoLabel : ""}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {t.common.estimatedTime}: {pick(service.demoDuration)}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/booking?service=${service.slug}`} className="rabbit-btn text-sm">
                <span>{t.common.bookThisService}</span>
                <ArrowRight className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={SITE_CONFIG.contact.phoneHref} className="rabbit-btn-outline text-sm">
                <Phone className="rabbit-btn-icon h-4 w-4 text-[#6D4FC2]" aria-hidden="true" />
                <span>{t.common.callNow}</span>
              </a>
            </div>
          </div>

          <div className="order-first flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-[#6D4FC2] text-white shadow-lg sm:h-24 sm:w-24 lg:order-last">
            <ServiceIcon name={service.iconName} className="h-10 w-10 sm:h-12 sm:w-12" />
          </div>
        </div>
      </section>

      {/* Tasks & Guarantee */}
      <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            {t.servicesPage.tasksIncluded}
          </h2>
          <div className="mt-4 space-y-3">
            {service.tasks.map((task, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#6D4FC2] dark:text-violet-400" aria-hidden="true" />
                <span className="text-sm font-medium text-[var(--text-primary)]">{pick(task)}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
            <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
              {pick({
                bn: "সেবার পরিধি ও মূল্য নির্ধারণ",
                en: "Service Scope & Pricing Policy",
              })}
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--text-muted)]">
              <li>
                •{" "}
                {pick({
                  bn: "ভিজিট ও সমস্যার ধরন যাচাই করে কাজ শুরুর আগে স্পষ্ট খরচ জানানো হয়।",
                  en: "Clear cost estimate is shared after initial inspection before work begins.",
                })}
              </li>
              <li>
                •{" "}
                {pick({
                  bn: "অতিরিক্ত পার্টস বা মালামাল প্রয়োজন হলে গ্রাহকের অনুমোদন নিয়ে ব্যবহার করা হয়।",
                  en: "Replacement parts or materials are only used with customer approval.",
                })}
              </li>
              <li>
                •{" "}
                {pick({
                  bn: "আবাসিক, কমার্শিয়াল ও প্রজেক্টের পরিধি অনুযায়ী সময় ও মূল্য সমন্বয় হতে পারে।",
                  en: "Duration and pricing adjust according to residential, commercial, or project scale.",
                })}
              </li>
            </ul>
          </div>

          <div className="rounded-2xl bg-[#232838] p-6 text-white">
            <div className="flex items-center gap-2.5 text-violet-300">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold">
                {pick(SITE_CONFIG.guarantee.title)}
              </h3>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              {pick(SITE_CONFIG.guarantee.summary)}
            </p>
            <ul className="mt-4 space-y-1.5 border-t border-slate-800 pt-3 text-xs text-slate-400">
              {SITE_CONFIG.guarantee.terms.map((term, i) => (
                <li key={i}>• {pick(term)}</li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Work Process */}
      <section className="mt-12">
        <h2 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
          {t.servicesPage.workProcessTitle}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--bg-subtle)] text-xs font-bold text-[#6D4FC2] dark:text-violet-300">
                {step.num}
              </span>
              <h3 className="font-display mt-3 text-base font-bold text-[var(--text-primary)]">
                {pick(step.title)}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                {pick(step.desc)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-display mb-5 text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            {t.servicesPage.relatedServices}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-10">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6D4FC2] hover:underline dark:text-violet-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.common.backToServices}</span>
        </Link>
      </div>
    </div>
  );
}
