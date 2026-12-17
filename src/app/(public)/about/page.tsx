"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Eye, HeartHandshake, ShieldCheck, Target } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

export default function AboutPage() {
  const { t, pick } = useI18n();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Intro Hero */}
      <section className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[var(--border-color)] bg-linear-to-br from-[var(--bg-subtle)] to-[var(--bg-surface)] p-6 sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
            {t.nav.about} • RABBIT SERVICE
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Home Maintenance &amp; Property Solutions
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {pick({
              bn: "Rabbit Service একটি পেশাদার হোম মেইনটেন্যান্স ও প্রপার্টি সলিউশন কোম্পানি, যা আবাসিক, কমার্শিয়াল এবং নতুন নির্মিত প্রপার্টির জন্য নির্ভরযোগ্য সেবা প্রদান করে। নতুন ইন্সটলেশন, কনস্ট্রাকশন-রিলেটেড টেকনিক্যাল কাজ, রেনোভেশন, ইন্টেরিয়র সলিউশন, ক্লিনিং, শিফটিং, মেরামত ও নিয়মিত রক্ষণাবেক্ষণ—সবকিছু এক ছাদের নিচে।",
              en: "Rabbit Service is a professional Home Maintenance & Property Solutions company serving residential, commercial and newly constructed properties. We provide new installations, construction-related technical works, renovation, interior solutions, cleaning, shifting, repairs and routine maintenance—all under one roof.",
            })}
          </p>
          <p className="mt-3 text-sm font-bold text-[#7a5ae0] dark:text-violet-300">
            One Call. Complete Property Solutions.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-[var(--border-color)] shadow-md lg:col-span-5">
          <Image
            src="/images/categories/about-team.svg"
            alt="Rabbit Service branded team working in a home"
            width={800}
            height={500}
            className="h-60 w-full object-cover object-center sm:h-72"
          />
        </div>
      </section>

      {/* Mission, Vision, Commitment */}
      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300">
            <Target className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
            OUR MISSION • OUR PURPOSE
          </p>
          <h2 className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
            {pick({ bn: "আমাদের লক্ষ্য", en: "Our Mission" })}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
            {pick({
              bn: "নতুন ইন্সটলেশন ও কনস্ট্রাকশন থেকে শুরু করে মেরামত, রেনোভেশন ও নিয়মিত রক্ষণাবেক্ষণ—প্রতিটি প্রপার্টি-সম্পর্কিত প্রয়োজনে নির্ভরযোগ্য ও সহজলভ্য সমাধান প্রদান করা।",
              en: "To provide reliable and accessible solutions for every property-related need, from new installations and construction services to repairs, renovation and ongoing maintenance.",
            })}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300">
            <Eye className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
            OUR VISION • OUR FUTURE
          </p>
          <h2 className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
            {pick({ bn: "আমাদের দৃষ্টিভঙ্গি", en: "Our Vision" })}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
            {pick({
              bn: "আবাসিক, কমার্শিয়াল ও কনস্ট্রাকশন খাতে সেবা সম্প্রসারণের মাধ্যমে বাংলাদেশে একটি বিশ্বস্ত হোম অ্যান্ড প্রপার্টি সলিউশন ব্র্যান্ড হিসেবে গড়ে ওঠা।",
              en: "To become a trusted Home & Property Solutions brand in Bangladesh, expanding our services across residential, commercial and construction sectors.",
            })}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[#7a5ae0] dark:text-violet-300">
            <HeartHandshake className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 text-xs font-bold tracking-wider text-[#7a5ae0] uppercase dark:text-violet-300">
            OUR COMMITMENT • OUR PROMISE
          </p>
          <h2 className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
            {pick({ bn: "আমাদের অঙ্গীকার", en: "Our Commitment" })}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
            {pick({
              bn: "আমরা মানসম্মত কাজ, স্বচ্ছ যোগাযোগ, সময়মতো সেবা এবং গ্রাহক সন্তুষ্টিতে প্রতিশ্রুতিবদ্ধ। প্রতিটি প্রজেক্টকে সমান দায়িত্ব ও যত্ন নিয়ে সম্পন্ন করি।",
              en: "We are committed to quality workmanship, transparent communication, timely service and customer satisfaction. Your Home, Our Responsibility.",
            })}
          </p>
        </div>
      </section>

      {/* 5-Day Free Service Guarantee */}
      <section
        id="guarantee"
        className="mt-12 rounded-3xl bg-[#232838] p-6 text-white sm:p-10"
      >
        <div>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-violet-500/20 px-3.5 py-1 text-xs font-semibold text-violet-300">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>5-DAY FREE SERVICE GUARANTEE</span>
            </div>
            <h2 className="font-display mt-3 text-2xl font-bold sm:text-3xl">
              {pick(SITE_CONFIG.guarantee.title)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {pick(SITE_CONFIG.guarantee.summary)}
            </p>
            <ul className="mt-6 grid gap-x-8 gap-y-3 text-sm text-slate-200 sm:grid-cols-2">
              {SITE_CONFIG.guarantee.terms.map((term, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <span>{pick(term)}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>
    </div>
  );
}
