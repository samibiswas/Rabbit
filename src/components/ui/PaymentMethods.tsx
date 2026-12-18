"use client";

import { Banknote, CreditCard } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

/**
 * Payment methods we accept — display only, no online payment is taken here.
 * Brand-coloured name badges so customers can recognise each method at a glance.
 */
export function PaymentMethods({ dark = false, compact = false }: { dark?: boolean; compact?: boolean }) {
  const { pick } = useI18n();

  const badge =
    "inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-3 text-[13px] font-extrabold shadow-sm ring-1 ring-black/5";

  return (
    <div>
      <p className={`text-xs font-bold tracking-wide ${dark ? "text-slate-300" : "text-slate-500"}`}>
        {pick({ bn: "পেমেন্ট মাধ্যম — কাজ শেষে পেমেন্ট করুন", en: "Payment methods — pay after the work" })}
      </p>
      <div className={`flex flex-wrap items-center gap-2 ${compact ? "mt-2" : "mt-3"}`}>
        <span className={badge} title="Cash on Delivery">
          <Banknote className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <span className="text-emerald-700">{pick({ bn: "নগদ টাকা", en: "Cash" })}</span>
        </span>
        <span className={badge} title="bKash">
          <span className="rounded bg-[#E2136E] px-1.5 py-0.5 leading-none text-white">bKash</span>
        </span>
        <span className={badge} title="Nagad">
          <span className="rounded bg-gradient-to-r from-[#F6921E] to-[#ED1C24] px-1.5 py-0.5 leading-none text-white">
            {pick({ bn: "নগদ", en: "Nagad" })}
          </span>
        </span>
        <span className={badge} title="Rocket">
          <span className="rounded bg-[#8C3494] px-1.5 py-0.5 leading-none text-white">Rocket</span>
        </span>
        <span className={badge} title="Card">
          <CreditCard className="h-4 w-4 text-[#1A1F71]" aria-hidden="true" />
          <span className="text-[#1A1F71]">{pick({ bn: "কার্ড", en: "Card" })}</span>
        </span>
      </div>
    </div>
  );
}
