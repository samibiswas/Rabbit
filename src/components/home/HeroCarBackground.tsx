"use client";

import { motion, useReducedMotion } from "framer-motion";
import "./hero-car-background.css";

/**
 * হিরো সেকশনের minimal scene (Figma design অনুযায়ী)।
 * - ডেস্কটপ: হিরোর ডানদিকে, headline-এর পাশে
 * - মোবাইল: হেডিংয়ের ওপরে সাধারণ ব্লক হিসেবে বসে
 * সাদা ঘর স্থির থাকে, কমলা van বাম দিক থেকে এসে ঘরের সামনে থামে — একবারই, loop নয়।
 */
type Props = { logoSrc?: string; className?: string };

const TEAL = "#175263";
const ORANGE = "#f07a45";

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
        aria-label="Rabbit Service van arriving at a house"
      >
        {/* ground line */}
        <line x1="24" y1="372" x2="616" y2="372" stroke="#9aa3b5" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />

        {/* house (static) */}
        <g>
          {/* body */}
          <rect x="352" y="196" width="216" height="176" fill="#f8d7bd" stroke={TEAL} strokeWidth="7" />
          {/* pitched roof */}
          <path
            d="M330 202 L460 92 L590 202 Z"
            fill="#ef8a52"
            stroke={TEAL}
            strokeWidth="7"
            strokeLinejoin="round"
          />
          {/* window with cross mullion */}
          <rect x="384" y="238" width="66" height="66" fill="#dbe7ec" stroke={TEAL} strokeWidth="6" />
          <path d="M417 238 V304 M384 271 H450" stroke={TEAL} strokeWidth="5" />
          {/* door */}
          <rect x="492" y="262" width="52" height="110" fill={TEAL} />
          <circle cx="532" cy="320" r="5" fill="#ffffff" />
          {/* clock badge on right eave */}
          <g>
            <circle cx="562" cy="196" r="32" fill="#ffffff" stroke={TEAL} strokeWidth="6" />
            <path
              d="M562 179 V196 L575 204"
              fill="none"
              stroke={ORANGE}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="562" cy="196" r="4" fill={TEAL} />
            <text
              x="562"
              y="256"
              textAnchor="middle"
              fill={TEAL}
              fontSize="21"
              fontWeight="700"
              style={{ fontFamily: "inherit" }}
            >
              ২ ঘণ্টা
            </text>
          </g>
        </g>

        {/* van: drives in from the left once, stops in front of the house */}
        <motion.g
          initial={reduceMotion ? { x: -36 } : { x: -460 }}
          animate={{ x: -36 }}
          transition={{ duration: reduceMotion ? 0 : 2.6, ease: [0.16, 0.8, 0.28, 1] }}
        >
          {/* cargo box */}
          <path d="M58 252 q0-16 16-16 h168 v118 H58 Z" fill={ORANGE} />
          {/* cab */}
          <path d="M242 262 h44 q18 0 30 16 l20 28 q6 9 6 20 v28 H242 Z" fill={ORANGE} />
          <path d="M254 274 h30 q12 0 20 11 l14 20 h-64 Z" fill="#dbe7ec" />
          {/* branding */}
          <text x="82" y="292" fill="#ffffff" fontSize="25" fontWeight="800" style={{ fontFamily: "inherit" }}>
            Rabbit
          </text>
          <text
            x="82"
            y="316"
            fill="#ffe3d3"
            fontSize="14"
            fontWeight="700"
            letterSpacing="4"
            style={{ fontFamily: "inherit" }}
          >
            SERVICE
          </text>
          {/* lights + bumper */}
          <rect x="330" y="322" width="13" height="13" rx="4" fill="#fff3c9" />
          <path d="M316 352 h28 q4 0 4 4 v6 h-32 Z" fill="#c9d4dc" />
          {/* wheels */}
          <g transform="translate(118 356)">
            <circle r="24" fill="#232838" />
            <g className="hcb-wheel">
              <circle r="13" fill="#e8edf1" />
              <path d="M0 -12 V12 M-12 0 H12" stroke="#232838" strokeWidth="3" />
            </g>
          </g>
          <g transform="translate(288 356)">
            <circle r="24" fill="#232838" />
            <g className="hcb-wheel">
              <circle r="13" fill="#e8edf1" />
              <path d="M0 -12 V12 M-12 0 H12" stroke="#232838" strokeWidth="3" />
            </g>
          </g>
        </motion.g>

        {/* technician steps out after the van stops */}
        <motion.g
          initial={reduceMotion ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, x: -26, y: -18 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 2.75, ease: "easeOut" }}
        >
          <g transform="translate(340 372)">
            {/* legs */}
            <path d="M-7 -34 L-9 0 M7 -34 L10 0" stroke="#2e3a45" strokeWidth="8" strokeLinecap="round" />
            {/* body */}
            <path d="M0 -72 V-32" stroke={TEAL} strokeWidth="17" strokeLinecap="round" />
            {/* arm holding toolbox */}
            <path d="M4 -64 L20 -42" stroke={TEAL} strokeWidth="7" strokeLinecap="round" />
            <rect x="12" y="-42" width="24" height="17" rx="3" fill={ORANGE} />
            <path d="M18 -42 v-5 h12 v5" fill="none" stroke="#2e3a45" strokeWidth="3" />
            {/* head + cap */}
            <circle cx="0" cy="-86" r="12" fill="#f2c49b" />
            <path d="M-13 -90 a13 13 0 0 1 26 0 Z" fill={ORANGE} />
            <rect x="6" y="-92" width="14" height="4" rx="2" fill={ORANGE} />
          </g>
        </motion.g>
      </svg>
    </div>
  );
}
