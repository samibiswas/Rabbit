"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Building2,
  CheckCircle2,
  Clock,
  Filter,
  HardHat,
  Home,
  Layers,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { ServiceCard } from "@/components/services/ServiceCard";
import { SERVICE_CATEGORIES, SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";
import { toBnDigits } from "@/lib/numerals";
import type { PropertyType, ServiceCategoryId } from "@/types/booking";

function ServicesCatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlCat = searchParams.get("category") as ServiceCategoryId | null;
  const urlProp = searchParams.get("property") as PropertyType | null;

  const { locale, t, pick } = useI18n();
  const fmtNum = (val: string | number) => (locale === "bn" ? toBnDigits(val) : String(val));

  const validUrlCat: ServiceCategoryId | "all" =
    urlCat && SERVICE_CATEGORIES.some((c) => c.id === urlCat) ? urlCat : "all";
  const validUrlProp: PropertyType | "all" =
    urlProp === "residential" || urlProp === "commercial" || urlProp === "new-construction"
      ? urlProp
      : "all";

  const [selectedCategory, setSelectedCategory] = useState<ServiceCategoryId | "all">(validUrlCat);
  const [selectedProperty, setSelectedProperty] = useState<PropertyType | "all">(validUrlProp);
  const [query, setQuery] = useState("");

  // Sync state when URL changes externally (e.g. clicking Header/Footer/Home links)
  useEffect(() => {
    setSelectedCategory(validUrlCat);
    setSelectedProperty(validUrlProp);
  }, [validUrlCat, validUrlProp]);

  const updateUrlParams = (cat: ServiceCategoryId | "all", prop: PropertyType | "all") => {
    const params = new URLSearchParams();
    if (cat !== "all") params.set("category", cat);
    if (prop !== "all") params.set("property", prop);
    const qs = params.toString();
    const target = qs ? `/services?${qs}` : "/services";
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", target);
    } else {
      router.replace(target, { scroll: false });
    }
  };

  const handleCategorySelect = (cat: ServiceCategoryId | "all") => {
    setSelectedCategory(cat);
    updateUrlParams(cat, selectedProperty);
  };

  const handlePropertySelect = (prop: PropertyType | "all") => {
    setSelectedProperty(prop);
    updateUrlParams(selectedCategory, prop);
  };

  const propertyCounts = useMemo(() => {
    const base = SERVICES.filter((s) =>
      selectedCategory === "all" ? true : s.categoryId === selectedCategory
    );
    return {
      all: base.length,
      residential: base.filter((s) => s.propertyTypes.includes("residential")).length,
      commercial: base.filter((s) => s.propertyTypes.includes("commercial")).length,
      "new-construction": base.filter((s) => s.propertyTypes.includes("new-construction")).length,
    };
  }, [selectedCategory]);

  const categoryCounts = useMemo(() => {
    const base = SERVICES.filter((s) =>
      selectedProperty === "all" ? true : s.propertyTypes.includes(selectedProperty)
    );
    const map: Record<string, number> = { all: base.length };
    for (const cat of SERVICE_CATEGORIES) {
      map[cat.id] = base.filter((s) => s.categoryId === cat.id).length;
    }
    return map;
  }, [selectedProperty]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((service) => {
      if (selectedCategory !== "all" && service.categoryId !== selectedCategory) return false;
      if (selectedProperty !== "all" && !service.propertyTypes.includes(selectedProperty)) return false;
      if (!q) return true;
      return (
        service.title.bn.toLowerCase().includes(q) ||
        service.title.en.toLowerCase().includes(q) ||
        service.shortDescription.bn.toLowerCase().includes(q) ||
        service.shortDescription.en.toLowerCase().includes(q) ||
        service.tasks.some(
          (task) => task.bn.toLowerCase().includes(q) || task.en.toLowerCase().includes(q)
        )
      );
    });
  }, [selectedCategory, selectedProperty, query]);

  const activeCategoryObj =
    selectedCategory !== "all"
      ? SERVICE_CATEGORIES.find((c) => c.id === selectedCategory)
      : undefined;

  const hasActiveFilters =
    selectedCategory !== "all" || selectedProperty !== "all" || query.trim().length > 0;

  const resetAllFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedProperty("all");
    updateUrlParams("all", "all");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-bold tracking-wider text-[#6D4FC2] uppercase dark:text-violet-300">
          {t.servicesPage.eyebrow}
        </p>
        <h1 className="font-display mt-1 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {t.servicesPage.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          {t.servicesPage.subtitle}
        </p>
      </div>

      {/* Filters */}
      <div className="mb-8 space-y-4 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-4 shadow-xs sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.common.searchPlaceholder}
              aria-label={t.common.searchPlaceholder}
              className="w-full rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] py-3 pr-4 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: t.common.allCategories, icon: Filter },
                { id: "residential", label: t.propertyTypes.residential, icon: Home },
                { id: "commercial", label: t.propertyTypes.commercial, icon: Building2 },
                { id: "new-construction", label: t.propertyTypes["new-construction"], icon: HardHat },
              ] as const
            ).map((prop) => {
              const Icon = prop.icon;
              const active = selectedProperty === prop.id;
              const count = propertyCounts[prop.id];
              return (
                <button
                  key={prop.id}
                  type="button"
                  onClick={() => handlePropertySelect(prop.id)}
                  aria-pressed={active}
                  className={`${
                    active ? "rabbit-btn" : "rabbit-btn-outline"
                  } !rounded-xl !px-3.5 !py-2 text-xs`}
                >
                  <Icon className="rabbit-btn-icon h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {prop.label} ({fmtNum(count)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2.5 border-t border-[var(--border-color)] pt-4">
          <button
            type="button"
            onClick={() => handleCategorySelect("all")}
            aria-pressed={selectedCategory === "all"}
            className={`${
              selectedCategory === "all" ? "rabbit-btn" : "rabbit-btn-outline"
            } !rounded-full !px-4 !py-2 text-xs`}
          >
            <Layers className="rabbit-btn-icon h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {t.servicesPage.allTab} ({fmtNum(categoryCounts.all ?? SERVICES.length)})
            </span>
          </button>
          {SERVICE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(cat.id)}
                aria-pressed={active}
                className={`${
                  active ? "rabbit-btn" : "rabbit-btn-outline"
                } !rounded-full !px-4 !py-2 text-xs`}
              >
                <Layers className="rabbit-btn-icon h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {fmtNum(cat.code)}. {pick(cat.title)} ({fmtNum(count)})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Category Details Banner */}
      {activeCategoryObj && (
        <div className="mb-6 rounded-2xl border border-[#6D4FC2]/20 bg-[var(--bg-subtle)]/70 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#6D4FC2] dark:text-violet-300">
                {pick(activeCategoryObj.subtitle)}
              </p>
              <h2 className="font-display mt-0.5 text-lg font-bold text-[var(--text-primary)]">
                {pick(activeCategoryObj.title)}
              </h2>
              <p className="mt-1 max-w-3xl text-sm text-[var(--text-muted)]">
                {pick(activeCategoryObj.description)}
              </p>
            </div>
            <span className="rounded-full bg-[#6D4FC2] px-3.5 py-1 text-xs font-semibold text-white">
              {fmtNum(filtered.length)} {pick({ bn: "টি সার্ভিস", en: "Services" })}
            </span>
          </div>
        </div>
      )}

      {/* Results Count Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
        <p className="font-medium">
          {pick({
            bn: `মোট ${fmtNum(filtered.length)}টি সার্ভিস দেখানো হচ্ছে`,
            en: `Showing ${filtered.length} service${filtered.length === 1 ? "" : "s"}`,
          })}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetAllFilters}
            className="inline-flex items-center gap-1.5 font-semibold text-[#6D4FC2] hover:underline dark:text-violet-300"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.common.resetFilters}</span>
          </button>
        )}
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[var(--border-color)] bg-[var(--bg-surface)] p-12 text-center">
          <p className="text-sm text-[var(--text-muted)]">{t.common.noResults}</p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="rabbit-btn mt-4 !text-xs"
          >
            <RotateCcw className="rabbit-btn-icon h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.common.resetFilters}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      )}

      {/* Service Details, Standards & Guarantee Info */}
      <section className="mt-14 space-y-6 rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6 shadow-xs sm:p-8">
        <div>
          <p className="text-xs font-bold tracking-wider text-[#6D4FC2] uppercase dark:text-violet-300">
            {pick({ bn: "সার্ভিস বিস্তারিত ও মানদণ্ড", en: "Service Details & Standards" })}
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[var(--text-primary)]">
            {pick({
              bn: "প্রতিটি সার্ভিসে কী কী সুবিধা পাচ্ছেন",
              en: "What Is Included With Every Service",
            })}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)]">
            {pick({
              bn: "র‍্যাবিট সার্ভিসের প্রতিটি কাজ দক্ষ ও যাচাইকৃত টেকনিশিয়ানের মাধ্যমে নির্দিষ্ট মানদণ্ড মেনে সম্পন্ন করা হয়। বাসা, অফিস কিংবা নতুন নির্মাণ—সব ধরনের প্রপার্টির জন্য আমরা একই রকম স্বচ্ছতা ও নিরাপত্তা নিশ্চিত করি।",
              en: "Every Rabbit Service visit is executed by vetted technicians following clear technical checklists. Whether for a home, office, or new construction site, we ensure transparent pricing, clean execution, and post-service support.",
            })}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Wrench,
              title: { bn: "সঠিক ডায়াগনোসিস ও টুলস", en: "Proper Diagnosis & Tools" },
              desc: {
                bn: "আধুনিক যন্ত্রপাতি ব্যবহার করে মূল সমস্যা নির্ণয় ও স্থায়ী সমাধান।",
                en: "Accurate fault inspection using proper diagnostic tools before repair.",
              },
            },
            {
              icon: CheckCircle2,
              title: { bn: "স্বচ্ছ মূল্য ও অনুমোদন", en: "Transparent Costing" },
              desc: {
                bn: "কাজ শুরু ও পার্টস পরিবর্তনের আগে গ্রাহকের সাথে স্পষ্ট আলোচনা।",
                en: "Clear cost estimate shared upfront before any parts or major work.",
              },
            },
            {
              icon: Clock,
              title: { bn: "সময়মতো সেবা ও আপডেট", en: "On-Time Arrival & Updates" },
              desc: {
                bn: "নির্ধারিত সময়ে টেকনিশিয়ান উপস্থিতি ও অনলাইন ট্র্যাকিং সুবিধা।",
                en: "Scheduled arrival with live booking tracking from submission to completion.",
              },
            },
            {
              icon: ShieldCheck,
              title: { bn: "৫ দিনের ফ্রি গ্যারান্টি", en: "5-Day Free Guarantee" },
              desc: {
                bn: pick(SITE_CONFIG.guarantee.summary),
                en: SITE_CONFIG.guarantee.summary.en,
              },
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6D4FC2]/10 text-[#6D4FC2] dark:text-violet-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-3 text-sm font-bold text-[var(--text-primary)]">
                  {pick(item.title)}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  {pick(item.desc)}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex items-start gap-3 rounded-2xl bg-[var(--bg-subtle)] p-4 text-xs text-[var(--text-muted)]">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#6D4FC2] dark:text-violet-300" aria-hidden="true" />
          <p>
            {pick({
              bn: "টিপস: যেকোনো সার্ভিস কার্ডের 'বিস্তারিত দেখুন' বাটনে ক্লিক করলে ওই সার্ভিসের সম্পূর্ণ কাজের তালিকা, আনুমানিক সময় এবং শর্তাবলি দেখতে পারবেন।",
              en: "Tip: Click 'View Details' on any service card to see the complete list of included tasks, estimated duration, and service terms.",
            })}
          </p>
        </div>
      </section>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-sm">Loading services...</div>}>
      <ServicesCatalogContent />
    </Suspense>
  );
}
