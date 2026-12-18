"use client";

import { motion, useReducedMotion } from "framer-motion";
import { RABBIT_LOGO_FULL, RABBIT_LOGO_ICON, RABBIT_LOGO_ICON_WHITE } from "@/lib/brand-logo";
import "./hero-car-background.css";

/**
 * Hero scene: ভাঙা-কমলা বাড়ি, premium কমলা van এসে থামে,
 * Rabbit Service কর্তৃক যাচাইকৃত technician professional toolbox নিয়ে বাড়ির দিকে যায়।
 * বাড়ির দেয়ালে AC থেকে পানি ফোঁটা — সমস্যার ছোট ইঙ্গিত।
 */
type Props = { logoSrc?: string; className?: string };

const TEAL = "#175263";
const PURPLE = "#7a5ae0";

export default function HeroCarBackground({ className = "" }: Props) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`hcb-root ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 640 420"
        preserveAspectRatio="xMidYMax meet"
        className="hcb-svg"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Rabbit Service technician arriving at a house"
      >
        <defs>
          <linearGradient id="hcb-van" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffa25e" />
            <stop offset="55%" stopColor="#f47c3c" />
            <stop offset="100%" stopColor="#e8641f" />
          </linearGradient>
          <linearGradient id="hcb-roof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f79a5f" />
            <stop offset="100%" stopColor="#ec7c3e" />
          </linearGradient>
          <linearGradient id="hcb-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fbe3cb" />
            <stop offset="100%" stopColor="#f6cfab" />
          </linearGradient>
          <linearGradient id="hcb-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e6f2f7" />
            <stop offset="100%" stopColor="#b9d6e2" />
          </linearGradient>
          <linearGradient id="hcb-uniform" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b6cf0" />
            <stop offset="100%" stopColor="#6a44d6" />
          </linearGradient>
          <linearGradient id="hcb-skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f6c491" />
            <stop offset="100%" stopColor="#eda96f" />
          </linearGradient>
          <radialGradient id="hcb-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7a4a21" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7a4a21" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ground */}
        <ellipse cx="320" cy="376" rx="300" ry="14" fill="url(#hcb-shadow)" />
        <line x1="24" y1="372" x2="616" y2="372" stroke="#b6a58f" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

        {/* house */}
        <g>
          <rect x="352" y="196" width="216" height="176" rx="4" fill="url(#hcb-wall)" stroke={TEAL} strokeWidth="7" />
          <path d="M330 202 L460 92 L590 202 Z" fill="url(#hcb-roof)" stroke={TEAL} strokeWidth="7" strokeLinejoin="round" />
          {/* roof tiles + one slipped/broken tile = house needs repair */}
          <path d="M386 166 h148 M410 142 h100" stroke="#d96f33" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
          <path d="M508 150 l26 22 l-14 8 l-24-20 Z" fill="#c95f27" stroke={TEAL} strokeWidth="3.5" strokeLinejoin="round" transform="rotate(9 512 165)" />
          {/* wall cracks + chipped plaster */}
          <path d="M470 214 l-8 16 l10 10 l-12 18 l7 12" fill="none" stroke="#b98a5e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M462 240 l-16 6 M466 262 l14 8" stroke="#b98a5e" strokeWidth="3" strokeLinecap="round" />
          <path d="M372 214 q14-8 24 2 q-4 12-16 12 q-12-2-8-14" fill="#eebd8f" opacity="0.8" />
          <path d="M540 330 q16-6 24 6 q-6 12-18 10 q-12-4-6-16" fill="#eebd8f" opacity="0.75" />
          {/* window: plain glass, small crack in one corner */}
          <rect x="384" y="232" width="66" height="66" rx="6" fill="url(#hcb-glass)" stroke={TEAL} strokeWidth="6" />
          <path d="M417 232 V298 M384 265 H450" stroke={TEAL} strokeWidth="5" />
          <path d="M450 232 l-14 14 M450 246 l-20 4 M436 246 l-2 16" stroke="#7fa3b5" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* door */}
          <rect x="492" y="262" width="52" height="110" rx="8" fill={TEAL} />
          <rect x="502" y="274" width="32" height="40" rx="5" fill="#ffffff" opacity="0.14" />
          <circle cx="532" cy="324" r="5" fill="#ffd9a8" />
          {/* AC unit with drip = problem cue */}
          <g>
            <rect x="398" y="308" width="54" height="34" rx="6" fill="#f4f7f9" stroke={TEAL} strokeWidth="4" />
            <path d="M406 318 h38 M406 326 h38 M406 334 h24" stroke="#9fb6c2" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="444" cy="334" r="3.5" fill="#e8641f" className="hcb-blink" />
            <path d="M416 342 q-5 8 0 12 q5-4 0-12" fill="#5fb3d9" className="hcb-drip" />
            <path d="M434 342 q-5 8 0 12 q5-4 0-12" fill="#5fb3d9" className="hcb-drip hcb-drip2" />
            <ellipse cx="425" cy="369" rx="20" ry="3.5" fill="#5fb3d9" opacity="0.35" />
          </g>
          {/* clock badge */}
          <g>
            <circle cx="562" cy="196" r="32" fill="#ffffff" stroke={TEAL} strokeWidth="6" />
            <path d="M562 179 V196 L575 204" fill="none" stroke="#e8641f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="562" cy="196" r="4" fill={TEAL} />
          </g>
        </g>

        {/* premium van */}
        <motion.g
          initial={reduceMotion ? { x: -48 } : { x: -470 }}
          animate={{ x: -48 }}
          transition={{ duration: reduceMotion ? 0 : 2.6, ease: [0.16, 0.8, 0.28, 1] }}
        >
          <ellipse cx="205" cy="372" rx="165" ry="10" fill="url(#hcb-shadow)" />
          {/* cargo body with rounded premium shape */}
          <path d="M52 268 q0-26 26-26 h150 q14 0 14 14 v98 H66 q-14 0-14-14 Z" fill="url(#hcb-van)" />
          {/* cab */}
          <path d="M242 252 h34 q20 0 34 18 l24 32 q8 11 8 24 v28 H242 Z" fill="url(#hcb-van)" />
          {/* glossy highlight + side stripe */}
          <path d="M52 258 q90-14 190-6 v14 q-100-8-190 4 Z" fill="#ffffff" opacity="0.28" />
          <path d="M52 330 h290 v10 H52 Z" fill="#ffffff" opacity="0.22" />
          <path d="M242 252 v102" stroke="#c65314" strokeWidth="3" opacity="0.55" />
          {/* cab window + mirror */}
          <path d="M254 264 h26 q13 0 22 12 l16 22 h-64 Z" fill="url(#hcb-glass)" stroke="#c65314" strokeWidth="3" />
          <rect x="322" y="282" width="10" height="20" rx="4" fill={TEAL} />
          <rect x="256" y="310" width="20" height="6" rx="3" fill="#8a3d0d" opacity="0.7" />
          {/* sliding-door panel line + chrome trim = premium finish */}
          <rect x="56" y="250" width="182" height="100" rx="12" fill="none" stroke="#c65314" strokeWidth="2.5" opacity="0.45" />
          <path d="M52 342 h290" stroke="#ffd9a8" strokeWidth="3" opacity="0.8" />
          {/* Van livery: Sami's transparent PNG printed directly on the orange cargo
              body — no white panel/box. A thin cream pinstripe frames it like
              professional vehicle branding, logo centred with balanced margins. */}
          <rect x="60" y="254" width="174" height="76" rx="13" fill="none" stroke="#fff3e2" strokeWidth="2" opacity="0.65" />
          <rect x="64" y="258" width="166" height="68" rx="10" fill="none" stroke={PURPLE} strokeWidth="1.2" opacity="0.28" />
          <image
            href={RABBIT_LOGO_FULL}
            x="66"
            y="266"
            width="162"
            height="47"
            preserveAspectRatio="xMidYMid meet"
            style={{ filter: "drop-shadow(0 1px 0 rgba(255,243,226,0.45))" }}
          />
          <path d="M82 320 h130" stroke="#fff3e2" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          <path d="M82 320 h42" stroke={PURPLE} strokeWidth="3" strokeLinecap="round" />
          {/* headlight, grille, bumper */}
          <path d="M326 316 h14 q4 8 0 16 h-14 Z" fill="#fff0b8" stroke="#d99a2b" strokeWidth="2" />
          <path d="M330 338 h12 M330 345 h12" stroke="#8a3d0d" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          <path d="M312 354 h32 q6 0 6 6 v4 h-38 Z" fill="#d7dee5" />
          {/* wheel arches + alloy wheels */}
          <path d="M84 354 a34 34 0 0 1 68 0 Z" fill="#7a3410" opacity="0.35" />
          <path d="M254 354 a34 34 0 0 1 68 0 Z" fill="#7a3410" opacity="0.35" />
          {[
            [118, 356],
            [288, 356],
          ].map(([cx, cy]) => (
            <g key={cx} transform={`translate(${cx} ${cy})`}>
              <circle r="25" fill="#1d2430" />
              <circle r="25" fill="none" stroke="#39424f" strokeWidth="3" />
              <g className="hcb-wheel">
                <circle r="14" fill="#eef2f6" />
                <path d="M0 -13 V13 M-11 -7 L11 7 M11 -7 L-11 7" stroke="#8b98a6" strokeWidth="4" strokeLinecap="round" />
                <circle r="4.5" fill={PURPLE} />
              </g>
            </g>
          ))}
        </motion.g>

        {/* walking path: van থেকে বাড়ির দরজার দিকে */}
        <path d="M296 375 Q390 364 500 375" fill="none" stroke={PURPLE} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 10" opacity="0.4" />

        {/* technician: professional branded character (Sami's reference style:
            purple cap + zip jacket with logo, ID badge, tool bag with logo),
            walking from the van toward the house door */}
        <motion.g
          initial={reduceMotion ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -46, y: 0 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.6, delay: reduceMotion ? 0 : 2.6, ease: "easeOut" }}
        >
          <g transform="translate(338 372) scale(1.24)">
            <ellipse cx="4" cy="3" rx="36" ry="5" fill="url(#hcb-shadow)" />
            <g className="hcb-walk">
              {/* legs: clear walking stride toward the house (right) */}
              <path d="M-3 -54 L-16 -30 L-24 -8" fill="none" stroke="#232a4d" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 -54 L18 -32 L30 -14" fill="none" stroke="#2e3763" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
              {/* shoes: back toe-off, front landing */}
              <path d="M-34 -4 q12-4 20 0 q4 2 2 6 h-24 q-3-4 2-6" fill="#141824" />
              <path d="M24 -12 h20 q6 1 5 7 h-27 q-2-6 2-7" fill="#141824" />
              {/* neck */}
              <rect x="-4" y="-106" width="13" height="16" rx="6" fill="#e8a87c" />
              {/* purple zip jacket */}
              <path d="M-19 -98 q21-11 42 0 l5 46 q-26 9-52 0 Z" fill="url(#hcb-uniform)" />
              <path d="M-19 -98 q21-11 42 0 l1 10 q-22-9-44 0 Z" fill="#5b3fd1" opacity="0.55" />
              {/* collar */}
              <path d="M-10 -100 l12 12 l12-12 l7 6 l-19 18 l-19-18 Z" fill="#5b3fd1" />
              {/* zipper */}
              <path d="M2 -86 v32" stroke="#e9e2ff" strokeWidth="3.5" strokeLinecap="round" />
              <rect x="-0.5" y="-84" width="5" height="8" rx="2" fill="#d9d0f7" />
              {/* chest logo: white icon directly on the jacket */}
              <image href={RABBIT_LOGO_ICON_WHITE} x="-17" y="-84" width="18" height="18" preserveAspectRatio="xMidYMid meet" />
              {/* ID badge on lanyard */}
              <path d="M12 -88 l4 12" stroke="#e9e2ff" strokeWidth="2.5" strokeLinecap="round" />
              <rect x="10" y="-77" width="13" height="17" rx="2.5" fill="#ffffff" />
              <circle cx="16.5" cy="-71.5" r="3.4" fill={PURPLE} />
              <path d="M13 -64.5 h7" stroke="#9aa3b5" strokeWidth="2" strokeLinecap="round" />
              {/* jacket hem + belt */}
              <rect x="-23" y="-56" width="50" height="8" rx="3.5" fill="#232a4d" />
              <rect x="-3" y="-56" width="11" height="8" rx="2" fill="#ffb25e" />
              {/* left arm swung back (walking) */}
              <path d="M-16 -92 L-30 -68 L-34 -48" fill="none" stroke="#e8a87c" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M-16 -92 L-26 -74" stroke="url(#hcb-uniform)" strokeWidth="15" strokeLinecap="round" />
              <circle cx="-34" cy="-46" r="5.6" fill="#f0b98a" />
              {/* right arm forward-down holding the tool bag */}
              <path d="M19 -92 L33 -70 L38 -52" fill="none" stroke="#e8a87c" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M19 -92 L28 -76" stroke="url(#hcb-uniform)" strokeWidth="15" strokeLinecap="round" />
              {/* tool bag: navy, handle, latches, white logo */}
              <g className="hcb-bag" transform="translate(40 -58)">
                <path d="M-10 0 v-8 q0-7 7-7 h14 q7 0 7 7 v8" fill="none" stroke="#141824" strokeWidth="5.5" strokeLinecap="round" />
                <circle cx="4" cy="-15" r="6" fill="#f0b98a" />
                <rect x="-26" y="0" width="58" height="40" rx="9" fill="#232a4d" />
                <rect x="-26" y="0" width="58" height="14" rx="7" fill="#2e3763" />
                <rect x="-26" y="12" width="58" height="3" fill="#141824" opacity="0.5" />
                <rect x="-18" y="8" width="8" height="11" rx="2" fill="#8b6cf0" />
                <rect x="16" y="8" width="8" height="11" rx="2" fill="#8b6cf0" />
                <image href={RABBIT_LOGO_ICON_WHITE} x="-7" y="18" width="21" height="19" preserveAspectRatio="xMidYMid meet" />
              </g>
              {/* head */}
              <circle cx="-16" cy="-114" r="5.5" fill="#e8a87c" />
              <circle cx="20" cy="-114" r="5.5" fill="#e8a87c" />
              <ellipse cx="2" cy="-114" rx="18" ry="19" fill="url(#hcb-skin)" />
              {/* hair at the sides under the cap */}
              <path d="M-16 -118 q-1-12 8-16 l0 14 q-5 0-8 2 M20 -118 q1-12-8-16 l0 14 q5 0 8 2" fill="#1d1710" />
              {/* purple cap with white logo, brim toward the house */}
              <path d="M-17 -122 a19 16 0 0 1 38 0 Z" fill="url(#hcb-uniform)" />
              <path d="M14 -124 h26 q8 0 7 8 h-33 Z" fill="#5b3fd1" />
              <image href={RABBIT_LOGO_ICON_WHITE} x="-5" y="-137" width="15" height="15" preserveAspectRatio="xMidYMid meet" />
              {/* face looking toward the house */}
              <path d="M-8 -116 q4-2.5 8 0 M7 -116 q4-2.5 8 0" stroke="#1d1710" strokeWidth="2.6" strokeLinecap="round" fill="none" />
              <circle cx="-3" cy="-111" r="2.6" fill="#1d1710" />
              <circle cx="12" cy="-111" r="2.6" fill="#1d1710" />
              <path d="M5 -110 q2.5 4 0 7" fill="none" stroke="#d18a52" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M-2 -100 q7 5.5 14 0" fill="none" stroke="#a85f33" strokeWidth="3" strokeLinecap="round" />
              <circle cx="-9" cy="-104" r="3.4" fill="#f2a56b" opacity="0.55" />
              <circle cx="16" cy="-104" r="3.4" fill="#f2a56b" opacity="0.55" />
            </g>
          </g>
        </motion.g>
      </svg>
    </div>
  );
}
