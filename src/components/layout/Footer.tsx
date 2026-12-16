"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarCheck, Clock, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SERVICE_CATEGORIES, SERVICES } from "@/config/services";
import { SITE_CONFIG } from "@/config/site";
import { useI18n } from "@/lib/i18n/context";

export function Footer() {
  const pathname = usePathname();
  const { t, pick } = useI18n();
  const featuredServices = SERVICES.slice(0, 2);
  const hideMobileStickyBar = pathname === "/booking" || pathname === "/track-booking";
  const [showMobileBar, setShowMobileBar] = useState(pathname !== "/" && !hideMobileStickyBar);

  useEffect(() => {
    if (hideMobileStickyBar) {
      setShowMobileBar(false);
      return;
    }
    if (pathname !== "/") {
      setShowMobileBar(true);
      return;
    }

    const hero = document.getElementById("home-hero");
    if (!hero || typeof IntersectionObserver === "undefined") {
      const onScroll = () => setShowMobileBar(window.scrollY > 360);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }

    setShowMobileBar(false);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setShowMobileBar(!entries[0].isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(hero);
    return () => io.disconnect();
  }, [pathname, hideMobileStickyBar]);

  return (
    <>
      <footer className="relative overflow-hidden border-t border-[var(--border-color)] bg-[#090D1C] text-slate-200">
        {/* Background Photo + High-Contrast Dark Overlay */}
        <Image
          src="/images/service-electrical-plumbing.jpg"
          alt=""
          fill
          sizes="100vw"
          className="pointer-events-none object-cover opacity-20"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#090D1C]/88 via-[#0B1024]/92 to-[#070A16]/96"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-24 sm:px-6 md:pb-12 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand + Social Icons */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/images/logo-icon.jpeg"
                  alt="Rabbit Service"
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-xl object-cover"
                />
                <div>
                  <span className="font-display block text-lg font-bold text-white">Rabbit</span>
                  <span className="block text-[10px] font-semibold tracking-[0.2em] text-slate-300 uppercase">
                    SERVICE
                  </span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                {pick({
                  bn: "বাসা, অফিস ও নতুন নির্মিত প্রপার্টির মেরামত, রক্ষণাবেক্ষণ, ইন্সটলেশন ও সম্পূর্ণ প্রপার্টি সলিউশন।",
                  en: "Complete home maintenance, repairs, installations, and property solutions for residential, commercial, and new construction properties.",
                })}
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rabbit Service Facebook"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-slate-200 transition-colors hover:border-[#6D4FC2] hover:bg-[#6D4FC2] hover:text-white"
                >
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Rabbit Service Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-slate-200 transition-colors hover:border-[#6D4FC2] hover:bg-[#6D4FC2] hover:text-white"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-display mb-3 text-sm font-semibold text-white">
                {t.footer.servicesHeading}
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {SERVICE_CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/services?category=${cat.id}`}
                      className="transition-colors hover:text-violet-300"
                    >
                      {pick(cat.title)}
                    </Link>
                  </li>
                ))}
                {featuredServices.map((srv) => (
                  <li key={srv.slug}>
                    <Link
                      href={`/services/${srv.slug}`}
                      className="transition-colors hover:text-violet-300"
                    >
                      {pick(srv.title)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-display mb-3 text-sm font-semibold text-white">
                {t.footer.quickLinksHeading}
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <Link href="/services" className="transition-colors hover:text-violet-300">
                    {t.nav.services}
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="transition-colors hover:text-violet-300">
                    {t.nav.team}
                  </Link>
                </li>
                <li>
                  <Link href="/track-booking" className="transition-colors hover:text-violet-300">
                    {t.nav.trackBooking}
                  </Link>
                </li>
                <li>
                  <Link href="/about#guarantee" className="transition-colors hover:text-violet-300">
                    {t.footer.guaranteeTermsLink}
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="transition-colors hover:text-violet-300">
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link href="/technician/apply" className="transition-colors hover:text-violet-300">
                    {pick({ bn: "Become a Technician", en: "Become a Technician" })}
                  </Link>
                </li>
                <li>
                  <Link href="/technician" className="transition-colors hover:text-violet-300">
                    {pick({ bn: "টেকনিশিয়ান পোর্টাল", en: "Technician Portal" })}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-display mb-3 text-sm font-semibold text-white">
                {t.footer.contactHeading}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <a href={SITE_CONFIG.contact.phoneHref} className="hover:text-violet-300">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-violet-300">
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <span>{pick(SITE_CONFIG.contact.address)}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                  <span>{pick(SITE_CONFIG.contact.hours)}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-400">
            <p>{t.footer.copyright}</p>
          </div>
        </div>
      </footer>

      {/* Two Sticky Floating Action Buttons (Desktop/Tablet md+ only) */}
      <div className="fixed right-5 bottom-5 z-40 hidden flex-col items-center gap-3 md:flex">
        <a
          href={SITE_CONFIG.contact.phoneHref}
          aria-label={SITE_CONFIG.isDemo ? "Call Rabbit Service (Demo)" : "Call Rabbit Service"}
          className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#6D4FC2] bg-linear-to-b from-[#7A5FC7] to-[#6D4FC2] text-white shadow-[0_0_0_4px_rgba(109,79,194,0.16),0_10px_24px_-4px_rgba(109,79,194,0.55)] transition-transform duration-300 hover:-translate-y-1"
        >
          <Phone
            className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
            aria-hidden="true"
          />
        </a>
        <a
          href={SITE_CONFIG.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={SITE_CONFIG.isDemo ? "WhatsApp Support (Demo)" : "WhatsApp Support"}
          className="group inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-emerald-600 bg-linear-to-b from-emerald-500 to-emerald-600 text-white shadow-[0_0_0_4px_rgba(16,185,129,0.16),0_10px_24px_-4px_rgba(5,150,105,0.5)] transition-transform duration-300 hover:-translate-y-1"
        >
          <MessageCircle
            className="h-6 w-6 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110"
            aria-hidden="true"
          />
        </a>
      </div>

      {/* Mobile Sticky Bottom 2-Button Bar: Call | Book (hidden on /booking & /track-booking) */}
      {!hideMobileStickyBar && (
        <div
          className={`fixed right-0 bottom-0 left-0 z-40 border-t border-[var(--border-color)] bg-[var(--bg-surface)]/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur-md transition-all duration-300 ease-out motion-reduce:transition-none md:hidden ${
            showMobileBar
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-full opacity-0"
          }`}
        >
          <div className="mx-auto flex max-w-md items-center gap-2.5">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="rabbit-btn-outline min-h-[48px] flex-1 whitespace-nowrap !rounded-xl !px-3 !py-2.5 text-sm"
            >
              <Phone className="rabbit-btn-icon h-4 w-4 shrink-0 text-[#6D4FC2] dark:text-violet-400" aria-hidden="true" />
              <span>{pick({ bn: "কল করুন", en: "Call Now" })}</span>
            </a>
            <Link
              href="/booking"
              className="rabbit-btn min-h-[48px] flex-[1.2] whitespace-nowrap !rounded-xl !px-3 !py-2.5 text-sm"
            >
              <CalendarCheck className="rabbit-btn-icon h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.bookNow}</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
