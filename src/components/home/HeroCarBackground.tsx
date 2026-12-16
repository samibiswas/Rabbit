"use client";

import { motion, useReducedMotion } from "framer-motion";
import { RABBIT_LOGO_FULL } from "@/lib/brand-logo";
import "./hero-car-background.css";

/**
 * Hero scene: ভাঙা-কমলা বাড়ি, premium কমলা van এসে থামে,
 * uniform-পরা technician unique toolbox নিয়ে বাড়ির দিকে যায়।
 * বাড়ির দেয়ালে AC থেকে পানি ফোঁটা — সমস্যার ছোট ইঙ্গিত।
 */
type Props = { logoSrc?: string; className?: string };

const TEAL = "#175263";
const PURPLE = "#8668e6";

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
          <radialGradient id="hcb-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7a4a21" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7a4a21" stopOpacity="0" />
          </radialGradient>
          <clipPath id="hcb-logo-clip">
            <rect x="60" y="260" width="176" height="58" rx="12" />
          </clipPath>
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
            <rect x="368" y="308" width="58" height="34" rx="6" fill="#f4f7f9" stroke={TEAL} strokeWidth="4" />
            <path d="M376 318 h42 M376 326 h42 M376 334 h26" stroke="#9fb6c2" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="416" cy="334" r="3.5" fill="#e8641f" className="hcb-blink" />
            <path d="M388 342 q-5 8 0 12 q5-4 0-12" fill="#5fb3d9" className="hcb-drip" />
            <path d="M406 342 q-5 8 0 12 q5-4 0-12" fill="#5fb3d9" className="hcb-drip hcb-drip2" />
            <ellipse cx="397" cy="369" rx="20" ry="3.5" fill="#5fb3d9" opacity="0.35" />
          </g>
          {/* clock badge */}
          <g>
            <circle cx="562" cy="196" r="32" fill="#ffffff" stroke={TEAL} strokeWidth="6" />
            <path d="M562 179 V196 L575 204" fill="none" stroke="#e8641f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="562" cy="196" r="4" fill={TEAL} />
            <text x="562" y="256" textAnchor="middle" fill={TEAL} fontSize="21" fontWeight="700" style={{ fontFamily: "inherit" }}>
              ২ ঘণ্টা
            </text>
          </g>
        </g>

        {/* premium van */}
        <motion.g
          initial={reduceMotion ? { x: -36 } : { x: -470 }}
          animate={{ x: -36 }}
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
          {/* real business logo, large and clearly readable on the van */}
          <rect x="58" y="258" width="180" height="62" rx="14" fill="#ffffff" />
          <image href={RABBIT_LOGO_FULL} x="66" y="264" width="164" height="50" clipPath="url(#hcb-logo-clip)" preserveAspectRatio="xMidYMid meet" />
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

        {/* technician: steps out, walks toward house */}
        <motion.g
          initial={reduceMotion ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -34, y: -14 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.1, delay: reduceMotion ? 0 : 2.7, ease: "easeOut" }}
        >
          <g transform="translate(338 372)">
            <ellipse cx="4" cy="2" rx="30" ry="5" fill="url(#hcb-shadow)" />
            {/* walking legs + shoes */}
            <path d="M-2 -46 L-16 -18 L-20 -2" fill="none" stroke="#2c3550" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M6 -46 L16 -24 L26 -6" fill="none" stroke="#38415e" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M-28 0 h18 q4 0 3-5 h-21 Z" fill="#1d2430" />
            <path d="M20 -4 h19 q5 1 3 6 h-22 Z" fill="#1d2430" />
            {/* neck */}
            <rect x="-4" y="-100" width="12" height="14" rx="5" fill="#e8a87c" />
            {/* uniform polo with collar + chest logo */}
            <path d="M-14 -92 q14-9 29 0 l5 46 q-19 7-39 0 Z" fill={PURPLE} />
            <path d="M-8 -94 l9 10 l9-10 l5 4 l-14 14 l-14-14 Z" fill="#5b3fd1" />
            <path d="M1 -80 v26" stroke="#ffffff" strokeWidth="3" opacity="0.65" />
            <rect x="-13" y="-82" width="13" height="13" rx="3.5" fill="#ffffff" />
            <path d="M-10 -76 q-2-6 1-6 M-5 -76 q0-7 3-6" fill="none" stroke={PURPLE} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="-6.5" cy="-72.5" r="2.6" fill={PURPLE} />
            <rect x="-16" y="-50" width="38" height="7" rx="3" fill="#2c3550" />
            <rect x="-3" y="-50" width="9" height="7" rx="2" fill="#ffb25e" />
            {/* ID badge */}
            <rect x="8" y="-76" width="11" height="15" rx="2" fill="#ffffff" />
            <circle cx="13.5" cy="-71" r="3" fill="#f47c3c" />
            <path d="M10.5 -65 h6" stroke="#9aa3b5" strokeWidth="2" strokeLinecap="round" />
            {/* left arm swinging */}
            <path d="M-12 -86 L-26 -60 L-20 -42" fill="none" stroke="#e8a87c" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M-12 -86 L-20 -70" stroke={PURPLE} strokeWidth="13" strokeLinecap="round" />
            <circle cx="-20" cy="-41" r="5" fill="#f0b98a" />
            {/* right arm holding toolbox */}
            <path d="M14 -86 L30 -64 L36 -48" fill="none" stroke="#e8a87c" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14 -86 L23 -72" stroke={PURPLE} strokeWidth="13" strokeLinecap="round" />
            {/* unique toolbox: rabbit-ear handle, tools peeking */}
            <g transform="translate(38 -46)">
              <path d="M-6 -8 q-6-18 2-19 q7 0 4 18 M8 -8 q1-19 9-17 q7 2 0 17" fill="none" stroke="#e8641f" strokeWidth="5" strokeLinecap="round" />
              <path d="M-14 -12 l-6-14 M22 -12 l8-12" stroke="#8b98a6" strokeWidth="5" strokeLinecap="round" />
              <circle cx="-22" cy="-28" r="5" fill="none" stroke="#8b98a6" strokeWidth="4" />
              <rect x="-20" y="-10" width="46" height="34" rx="9" fill={TEAL} />
              <rect x="-20" y="-10" width="46" height="12" rx="6" fill="#1f6a7d" />
              <rect x="-5" y="-4" width="16" height="10" rx="3" fill="#ffb25e" />
              <circle cx="3" cy="14" r="8" fill="#ffffff" />
              <path d="M-1 9 q-3-8 1-9 M6 9 q0-9 4-8" fill="none" stroke="#e8641f" strokeWidth="3" strokeLinecap="round" />
              <circle cx="3" cy="16" r="4.5" fill="#e8641f" />
            </g>
            {/* head: ear, hair, cap with logo, friendly face */}
            <circle cx="-13" cy="-106" r="4.5" fill="#e8a87c" />
            <ellipse cx="2" cy="-107" rx="15.5" ry="16.5" fill="#f0b98a" />
            <path d="M-13 -110 q0-15 15-15 q14 0 15 13 q-6-8-15-8 q-10 0-15 10" fill="#2c2118" />
            <path d="M-15 -114 a17 14 0 0 1 34 0 Z" fill="#f47c3c" />
            <path d="M-15 -114 a17 14 0 0 1 34 0" fill="none" stroke="#e8641f" strokeWidth="3" />
            <path d="M13 -116 h21 q6 0 5 6 h-26 Z" fill="#e8641f" />
            <circle cx="2" cy="-121" r="5" fill="#ffffff" />
            <path d="M0 -122 q-2-5 1-5 M4 -122 q0-6 3-5" fill="none" stroke={PURPLE} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M6 -111 q4-2 8 0" stroke="#2c2118" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <circle cx="10" cy="-106" r="2.3" fill="#2c2118" />
            <path d="M14 -104 q3 3 0 6" fill="none" stroke="#d18a52" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M6 -96 q6 5 12 1" fill="none" stroke="#a85f33" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="4" cy="-100" r="3" fill="#f2a56b" opacity="0.55" />
          </g>
        </motion.g>
      </svg>
    </div>
  );
}
