"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { MoveHorizontal, Plus } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { site } from "@/content/site";

const { social } = site;
const { card } = social;

// The photo's own pixel size, and the card face's size before it is placed.
const PHOTO_W = 1199;
const PHOTO_H = 1312;
const CARD_W = 720;
const CARD_H = 440;

/*
 * Maps the flat card onto the card held in the photo, corners
 * (147,444) (869,520) (869,906) (207,931), so it sits at the same angle.
 */
const PLACE =
  "matrix3d(1.32567,0.29877,0,0.000371567,0.179003,1.29859,0,0.000205987,0,0,1,0,147,444,0,1)";

const FADE =
  "linear-gradient(to right, transparent 0%, #000 14%, #000 93%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 6%, #000 92%, transparent 100%)";
const fadeStyle = {
  maskImage: FADE,
  WebkitMaskImage: FADE,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
} as const;

/** The photo with a real profile card floating over his hand. It spins on hover. */
export function SocialCard() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const seen = useInView(wrapRef, { once: true, amount: 0.5 });

  // The card is laid out in the photo's pixels, then scaled with it.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) =>
      setScale(entry.contentRect.width / PHOTO_W),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // One spin the first time it comes into view.
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setSpinning(true), 500);
    return () => window.clearTimeout(id);
  }, [seen]);

  const ready = scale > 0;
  const spin = () => setSpinning(true);

  return (
    <div
      ref={wrapRef}
      className="relative aspect-[1199/1312] w-full select-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
      <img
        src={social.image}
        alt={social.alt}
        width={PHOTO_W}
        height={PHOTO_H}
        loading="lazy"
        className="absolute inset-0 size-full"
        style={fadeStyle}
      />
      {/* The same photo without the printed card, under the live one */}
      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
      <img
        src={social.plate}
        alt=""
        width={PHOTO_W}
        height={PHOTO_H}
        loading="lazy"
        className={`absolute inset-0 size-full transition-opacity duration-300 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        style={fadeStyle}
      />
      {/* Light from the palm while the card turns */}
      <span
        className={`pointer-events-none absolute top-[29%] left-[6%] h-[49%] w-[76%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(252_249_236/0.98)_40%,rgb(238_246_196/0.8)_68%,transparent)] transition-opacity duration-300 ${
          spinning ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden
      />

      <div
        className={`absolute top-0 left-0 origin-top-left transition-opacity duration-300 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        style={{
          width: PHOTO_W,
          height: PHOTO_H,
          transform: `scale(${scale || 1})`,
        }}
      >
        <a
          href={site.links.instagram}
          target="_blank"
          rel="noreferrer"
          aria-label={`${social.cta} (${social.handle})`}
          onPointerEnter={spin}
          onFocus={spin}
          className="absolute top-0 left-0 block rounded-[48px] font-(family-name:--font-inter) antialiased"
          style={{
            width: CARD_W,
            height: CARD_H,
            transformOrigin: "0 0",
            transform: PLACE,
          }}
        >
          <div
            className="size-full animate-card-float motion-reduce:animate-none"
            style={{ perspective: 1400, perspectiveOrigin: "40% 60%" }}
          >
            <div
              className={`relative size-full [transform-style:preserve-3d] motion-reduce:animate-none ${
                spinning ? "animate-card-spin" : ""
              }`}
              style={{
                transformOrigin: `calc(50% + ${SHIFT_X / 2}px) calc(50% + ${SHIFT_Y / 2}px) ${-DEPTH / 2}px`,
              }}
              onAnimationEnd={(e) => {
                if (e.target === e.currentTarget) setSpinning(false);
              }}
            >
              <Front />
              <Edge />
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}

/*
 * The card is a thick glass slab. Its back sits DEPTH pixels behind the face
 * and is pushed down and to the left, so the edge shows along the left and
 * bottom, as in the photo, and stays solid while it turns.
 */
const DEPTH = 34;
const SHIFT_X = -30;
const SHIFT_Y = 22;
const SLICES = 24;
const sliceAt = (t: number) =>
  `translate3d(${t * SHIFT_X}px, ${t * SHIFT_Y}px, ${-t * DEPTH}px)`;

/** The slab's edge: polished olive-gold glass with a bright streak along it. Slices are hollow so the face stays see-through. */
function Edge() {
  return (
    <>
      {Array.from({ length: SLICES }, (_, i) => {
        const t = (i + 1) / SLICES;
        // Glass sides: clear near the faces, a lit streak, a deeper gold body.
        const streak = Math.exp(-(((t - 0.35) / 0.1) ** 2));
        const light = Math.round(74 - t * 20 + streak * 16);
        const sat = Math.round(34 + t * 18 + streak * 16);
        const alpha = (0.55 + streak * 0.3).toFixed(2);
        return (
          <div
            key={i}
            className="absolute inset-0 rounded-[48px]"
            style={{
              transform: sliceAt(t),
              border: `4px solid hsl(56 ${sat}% ${light}% / ${alpha})`,
            }}
            aria-hidden
          />
        );
      })}
      <BackPane />
    </>
  );
}

/**
 * The slab's back surface: plain frosted glass with nothing printed on it.
 * Seen from behind, the bio on the front shows through it, softened.
 */
function BackPane() {
  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-[48px] bg-[linear-gradient(150deg,rgb(250_252_232/0.5)_0%,rgb(236_240_206/0.4)_50%,rgb(220_226_180/0.46)_100%)] shadow-[inset_0_0_0_2px_rgb(244_250_170/0.95),inset_0_0_0_6px_rgb(210_222_120/0.45),inset_0_-30px_60px_rgb(255_255_255/0.3),0_0_14px_rgb(226_240_120/0.35),0_20px_32px_rgb(60_56_20/0.2)]"
      style={{ transform: sliceAt(1) }}
      aria-hidden
    >
      <span className="absolute -top-[30%] left-[30%] h-[170%] w-[120px] rotate-[24deg] bg-linear-to-r from-transparent via-white/30 to-transparent" />
    </div>
  );
}

// The printed front surface. From behind it shows through the glass, mirrored.
const face = "absolute inset-0 overflow-hidden rounded-[48px]";

// Column widths for posts, followers and following.
const STAT_W = ["w-[96px]", "w-[148px]", "w-[148px]"];

function Front() {
  return (
    <div
      style={{ transform: "translateZ(0.5px)" }}
      className={`${face} bg-[linear-gradient(150deg,rgb(255_253_246/0.55)_0%,rgb(248_244_230/0.3)_45%,rgb(236_230_210/0.22)_100%)] backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_2px_0_rgb(255_255_255/0.95),inset_2px_0_0_rgb(255_255_255/0.85),inset_0_0_0_2px_rgb(255_255_255/0.7),inset_0_0_0_5px_rgb(236_244_190/0.35),inset_0_-24px_50px_rgb(255_255_255/0.25)]`}
    >
      {/* Glass sheen */}
      <span
        className="pointer-events-none absolute -top-1/2 left-[-20%] h-full w-[140%] rotate-[-8deg] bg-linear-to-b from-white/50 to-transparent"
        aria-hidden
      />
      {/* A diagonal glint across the glass */}
      <span
        className="pointer-events-none absolute -top-[30%] left-[52%] h-[170%] w-[90px] rotate-[24deg] bg-linear-to-r from-transparent via-white/35 to-transparent"
        aria-hidden
      />

      <span className="absolute top-[30px] left-[56px] inline-flex h-[66px] items-center gap-[14px] rounded-full bg-[#78744a]/90 px-[26px] text-[30px] tracking-[-0.01em] text-[#f6f3e7]">
        <InstagramIcon className="size-[34px]" strokeWidth={1.9} aria-hidden />
        {social.handle}
      </span>

      {/* Avatar with the story ring */}
      <div className="absolute top-[118px] left-[72px] size-[206px] rounded-full bg-[conic-gradient(from_200deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5,#feda75)] p-[7px]">
        <div className="size-full overflow-hidden rounded-full border-[5px] border-[#f1ecdf]">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
          <img
            src={card.avatar}
            alt=""
            className="size-full scale-[1.16] object-cover"
          />
        </div>
        <span className="absolute right-[-2px] bottom-0 grid size-[54px] place-items-center rounded-full border-[3px] border-[#4d4b2c] bg-[#f3efdc] text-[#141410]">
          <Plus className="size-[30px]" strokeWidth={2.6} aria-hidden />
        </span>
      </div>

      <p className="absolute top-[132px] left-[318px] text-[44px] leading-none font-semibold tracking-[-0.02em] text-[#141410]">
        {card.name}
      </p>
      <ul className="absolute top-[204px] left-[302px] flex text-center text-[#141410]">
        {card.stats.map((stat, i) => (
          <li
            key={stat.label}
            className={`${STAT_W[i]} ${i ? "border-l-2 border-[#8f8a72]/70" : ""}`}
          >
            <span className="block text-[33px] leading-[1.15] font-semibold tracking-[-0.01em]">
              {stat.value}
            </span>
            <span className="block text-[23px] leading-[1.25] tracking-[-0.01em] text-[#1f1f1a]">
              {stat.label}
            </span>
          </li>
        ))}
      </ul>

      <div className="absolute top-[340px] left-[112px] flex gap-[18px]">
        <IndiaFlag />
        <UsFlag />
      </div>
      <p className="absolute top-[386px] left-[106px] flex items-center gap-[12px] text-[30px] leading-none tracking-[-0.01em] text-[#141410]">
        <Pushpin />
        {card.places[0]}
        <span className="ml-[4px] grid h-[44px] w-[46px] place-items-center rounded-[9px] bg-[#6b6a3d] text-white">
          <MoveHorizontal className="size-[30px]" strokeWidth={2.6} aria-hidden />
        </span>
        {card.places[1]}
      </p>
    </div>
  );
}

/** A red map pin, like the 📍 emoji, drawn so it looks the same everywhere. */
function Pushpin() {
  return (
    <svg viewBox="0 0 20 36" className="h-[36px] w-[20px]" aria-hidden>
      <defs>
        <radialGradient id="pin-head" cx="35%" cy="32%" r="70%">
          <stop offset="0" stopColor="#ff8a7e" />
          <stop offset="0.45" stopColor="#e3352b" />
          <stop offset="1" stopColor="#9c1810" />
        </radialGradient>
      </defs>
      <path d="M10 17 L10 35" stroke="#8d8d8d" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="10" cy="10" r="8.6" fill="url(#pin-head)" />
    </svg>
  );
}

function IndiaFlag() {
  return (
    <svg viewBox="0 0 30 20" className="h-[30px] w-[46px] rounded-[3px] shadow-sm" aria-hidden>
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.67" fill="#ff9933" />
      <rect y="13.33" width="30" height="6.67" fill="#138808" />
      <circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" strokeWidth="0.6" />
      <circle cx="15" cy="10" r="0.6" fill="#000080" />
    </svg>
  );
}

function UsFlag() {
  return (
    <svg viewBox="0 0 30 20" className="h-[30px] w-[46px] rounded-[3px] shadow-sm" aria-hidden>
      <rect width="30" height="20" fill="#fff" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} y={(i * 20) / 6.5} width="30" height={20 / 13} fill="#b22234" />
      ))}
      <rect width="13" height="10.77" fill="#3c3b6e" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle
          key={i}
          cx={1.8 + (i % 4) * 3.1}
          cy={1.8 + Math.floor(i / 4) * 3.4}
          r="0.55"
          fill="#fff"
        />
      ))}
    </svg>
  );
}
