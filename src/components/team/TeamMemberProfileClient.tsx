"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  CalendarCheck,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  Phone,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import type { DEMO_TEAM_MEMBERS } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

type TeamMember = (typeof DEMO_TEAM_MEMBERS)[number];

export function TeamMemberProfileClient({ member }: { member: TeamMember }) {
  const { pick } = useI18n();
  const [copied, setCopied] = useState(false);

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(member.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/team"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7a5ce0] hover:underline dark:text-violet-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{pick({ bn: "সকল টেকনিশিয়ান", en: "All Technicians" })}</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mt-5 overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-lg"
      >
        {/* Modern Profile Banner */}
        <div className="bg-[#232838] bg-linear-to-r from-[#232838] via-[#2E2A4A] to-[#3D3570] px-6 py-8 text-white sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white backdrop-blur-xs">
                <UserRound className="h-9 w-9" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-white/15 px-2.5 py-0.5 font-mono text-xs font-bold">
                    {member.id}
                  </span>
                  {SITE_CONFIG.isDemo && (
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                      {pick({ bn: "সক্রিয় (ডেমো)", en: "Active (Demo)" })}
                    </span>
                  )}
                </div>
                <h1 className="font-display mt-1.5 text-2xl font-bold sm:text-3xl">
                  {pick(member.name)}
                </h1>
                <p className="text-xs font-medium text-violet-200">{pick(member.role)}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopyId}
              className="rabbit-btn-outline !rounded-xl !border-white/20 !bg-white/10 !px-4 !py-2.5 !text-xs !text-white hover:!bg-white/20"
            >
              {copied ? (
                <Check className="rabbit-btn-icon h-4 w-4 text-emerald-300" aria-hidden="true" />
              ) : (
                <Copy className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {copied
                  ? pick({ bn: "কপি হয়েছে", en: "Copied" })
                  : `${pick({ bn: "আইডি কপি", en: "Copy ID" })} (${member.id})`}
              </span>
            </button>
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200">
            {pick(member.bio)}
          </p>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6 sm:p-8">
          {/* Verification Notice */}
          {SITE_CONFIG.isDemo && (
            <div className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-bold">
                  {pick({ bn: "যাচাইকরণ তথ্য (Demo Profile)", en: "Verification Notice (Demo Profile)" })}
                </p>
                <p className="mt-0.5">
                  {pick({
                    bn: "ডেমোস্ট্রেশন নমুনা প্রোফাইল — প্রকৃত কর্মী যাচাইকরণ অফিসিয়াল নথিপত্রের মাধ্যমে করা হয়।",
                    en: "Demonstration sample profile — actual staff verification is conducted via official documentation.",
                  })}
                </p>
              </div>
            </div>
          )}

          {/* 3 Bento Metrics */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <Briefcase className="h-4 w-4 text-[#7a5ce0]" aria-hidden="true" />
                <span>{pick({ bn: "অভিজ্ঞতা", en: "Experience" })}</span>
              </div>
              <p className="font-display mt-1.5 text-xl font-bold text-[var(--text-primary)]">
                {member.experienceYears}+ {pick({ bn: "বছর", en: "Years" })}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <Calendar className="h-4 w-4 text-[#7a5ce0]" aria-hidden="true" />
                <span>{pick({ bn: "যোগদানের তারিখ", en: "Joined Date" })}</span>
              </div>
              <p className="font-display mt-1.5 text-xl font-bold text-[var(--text-primary)]">
                {pick(member.joinedDate)}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-4">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <CheckCircle2 className="h-4 w-4 text-[#7a5ce0]" aria-hidden="true" />
                <span>{pick({ bn: "সম্পন্ন কাজ (ডেমো)", en: "Completed Jobs (Demo)" })}</span>
              </div>
              <p className="font-display mt-1.5 text-xl font-bold text-[var(--text-primary)]">
                {member.demoJobsCount}
              </p>
            </div>
          </div>

          {/* Skills & Service Areas */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-5">
              <h2 className="font-display text-sm font-bold text-[var(--text-primary)]">
                {pick({ bn: "দক্ষতাসমূহ (Skills)", en: "Skills" })}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {member.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="rounded-full bg-[var(--bg-subtle)] px-3 py-1 text-xs font-semibold text-[#7a5ce0] dark:text-violet-300"
                  >
                    {pick(skill)}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-page)] p-5">
              <h2 className="font-display text-sm font-bold text-[var(--text-primary)]">
                {pick({ bn: "সেবা এলাকা", en: "Service Areas" })}
              </h2>
              <p className="mt-3 flex items-start gap-2 text-sm text-[var(--text-muted)]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7a5ce0]" aria-hidden="true" />
                <span>{pick(member.areas)}</span>
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 border-t border-[var(--border-color)] pt-5">
            <Link href="/booking" className="rabbit-btn text-sm">
              <CalendarCheck className="rabbit-btn-icon h-4 w-4" aria-hidden="true" />
              <span>{pick({ bn: "এই টেকনিশিয়ান বুক করুন", en: "Book This Technician" })}</span>
            </Link>
            <a href={SITE_CONFIG.contact.phoneHref} className="rabbit-btn-outline text-sm">
              <Phone className="rabbit-btn-icon h-4 w-4 text-[#7a5ce0]" aria-hidden="true" />
              <span>
                {pick({ bn: "অফিস ভেরিফিকেশন কল", en: "Office Verification Call" })} (
                {SITE_CONFIG.contact.phoneDisplay})
              </span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
