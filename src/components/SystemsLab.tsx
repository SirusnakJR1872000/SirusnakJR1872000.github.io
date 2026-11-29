"use client";

import { useEffect, useState } from "react";
import {
  ChartNoAxesColumnIncreasing,
  CloudUpload,
  FlaskConical,
  Image as ImageIcon,
  Layers,
  type LucideIcon,
  Network,
  SquarePlus,
  Target,
} from "lucide-react";
import { site } from "@/content/site";

const { systems } = site;

/*
 * The lab is the rendered artwork, with light, hover areas and notes laid
 * over it. Positions are in the artwork's own 1192×580 pixels.
 */
const W = 1192;
const H = 580;
const x = (n: number) => `${(n / W) * 100}%`;
const y = (n: number) => `${(n / H) * 100}%`;
const box = (l: number, t: number, r: number, b: number) => ({
  left: x(l),
  top: y(t),
  width: x(r - l),
  height: y(b - t),
});

const STEP_ICONS: Record<string, LucideIcon> = {
  flask: FlaskConical,
  layers: Layers,
  cloud: CloudUpload,
  chart: ChartNoAxesColumnIncreasing,
};

const DOMAIN_ICONS: Record<string, LucideIcon> = {
  vision: ImageIcon,
  analytics: ChartNoAxesColumnIncreasing,
  target: Target,
  clinical: SquarePlus,
  rag: Layers,
  mlops: Network,
};

// Where each glass cube, arrow and domain sits in the artwork.
const CUBES: [number, number, number, number][] = [
  [70, 158, 328, 348],
  [340, 168, 562, 352],
  [570, 178, 762, 352],
  [768, 184, 1006, 348],
];
const ARROWS: [number, number][] = [
  [357, 268],
  [590, 268],
  [787, 268],
];
const DOMAINS: [number, number][] = [
  [200, 320],
  [340, 482],
  [484, 645],
  [648, 810],
  [812, 930],
  [932, 1095],
];

const FADE =
  "linear-gradient(to right, transparent 0%, #000 10%), linear-gradient(to top, transparent 0%, #000 9%)";

/** The lab scene: lifecycle cubes on a platform above the domain panel. */
export function SystemsLab() {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState<number | null>(null);

  // Steps light up in turn, unless someone is looking at one.
  useEffect(() => {
    if (held !== null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setActive((a) => (a + 1) % systems.lifecycle.length),
      2600,
    );
    return () => window.clearInterval(id);
  }, [held]);

  const lit = held ?? active;

  return (
    <div className="@container relative aspect-[1192/580] w-full select-none">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
      <img
        src="/images/systems/lab.webp"
        alt={`${systems.lab}: ${systems.lifecycle.map((s) => s.title.join(" ")).join(", ")} on a platform above ${systems.domains.map((d) => d.label.join(" ")).join(", ")}.`}
        width={W}
        height={H}
        fetchPriority="high"
        className="absolute inset-0 size-full"
        style={{
          maskImage: FADE,
          WebkitMaskImage: FADE,
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />

      {/* The sign breathes */}
      <span
        className="pointer-events-none absolute animate-glow rounded-[50%] bg-[radial-gradient(closest-side,rgb(230_255_120/0.55),transparent)] mix-blend-screen motion-reduce:animate-none"
        style={box(290, 60, 825, 140)}
        aria-hidden
      />
      {/* The chart on the wall flickers */}
      <span
        className="pointer-events-none absolute animate-glow bg-[radial-gradient(closest-side,rgb(220_255_110/0.45),transparent)] mix-blend-screen [animation-duration:3.2s] motion-reduce:animate-none"
        style={box(1050, 80, 1185, 190)}
        aria-hidden
      />

      {/* Lifecycle cubes */}
      <ol>
        {systems.lifecycle.map((step, i) => {
          const [l, t, r, b] = CUBES[i];
          const on = i === lit;
          return (
            <li
              key={step.icon}
              className="absolute outline-none"
              style={box(l, t, r, b)}
              onPointerEnter={() => setHeld(i)}
              onPointerLeave={() => setHeld(null)}
              onFocus={() => setHeld(i)}
              onBlur={() => setHeld(null)}
              tabIndex={0}
              aria-label={`${step.title.join(" ")}: ${step.detail}`}
            >
              <span
                className={`pointer-events-none absolute inset-[-6%] rounded-[12%] bg-[radial-gradient(closest-side,rgb(225_255_110/0.5),rgb(190_240_80/0.12)_70%,transparent)] mix-blend-screen transition-opacity duration-700 ${
                  on ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden
              />
              {/* A scan of light passes down the active cube */}
              <span
                className={`pointer-events-none absolute inset-x-[4%] inset-y-0 overflow-hidden rounded-[6%] transition-opacity duration-500 ${
                  on ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden
              >
                <span className="absolute inset-x-0 h-[16%] animate-cube-scan bg-linear-to-b from-transparent via-[#eaff9a]/55 to-transparent mix-blend-screen motion-reduce:hidden" />
              </span>

              <div
                className={`pointer-events-none absolute bottom-[calc(100%+0.6cqw)] left-1/2 z-10 w-[21cqw] -translate-x-1/2 rounded-[0.9cqw] border border-[#cfe98a] bg-[#fffdf3]/95 px-[1.2cqw] py-[0.9cqw] text-left shadow-[0_1cqw_2.4cqw_rgb(60_80_20/0.25)] backdrop-blur-sm transition duration-300 ${
                  held === i
                    ? "translate-y-0 opacity-100"
                    : "translate-y-[0.6cqw] opacity-0"
                }`}
              >
                <p className="text-[clamp(11px,1.15cqw,15px)] leading-snug font-semibold text-ink">
                  {step.title.join(" ")}
                </p>
                <p className="mt-[0.3cqw] text-[clamp(11px,1.1cqw,14px)] leading-snug text-ink-soft">
                  {step.detail}
                </p>
                <p className="mt-[0.4cqw] text-[clamp(10px,0.95cqw,13px)] font-medium text-accent">
                  {step.tools}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Data moving along the arrows into the active step */}
      {ARROWS.map(([ax, ay], i) => (
        <span
          key={ax}
          className={`pointer-events-none absolute size-[2.6cqw] -translate-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(240_255_160/0.95),transparent)] mix-blend-screen transition-opacity duration-500 ${
            lit === i + 1 ? "animate-glow opacity-100" : "opacity-0"
          }`}
          style={{ left: x(ax), top: y(ay) }}
          aria-hidden
        />
      ))}

      {/* Domains */}
      <ul>
        {systems.domains.map((domain, i) => {
          const [l, r] = DOMAINS[i];
          return (
            <li
              key={domain.icon}
              className="group absolute"
              style={box(l, 428, r, 530)}
            >
              <span
                className="pointer-events-none absolute inset-0 rounded-[1cqw] bg-[radial-gradient(closest-side,rgb(225_255_110/0.45),transparent)] opacity-0 mix-blend-screen transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden
              />
              <span className="sr-only">{domain.label.join(" ")}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Small screens get the same content as plain cards. */
export function SystemsLabCompact() {
  return (
    <div className="space-y-5">
      <ol className="grid grid-cols-2 gap-3">
        {systems.lifecycle.map((step, i) => {
          const Icon = STEP_ICONS[step.icon] ?? Layers;
          return (
            <li
              key={step.icon}
              className="relative overflow-hidden rounded-2xl border border-[#cfe98a] bg-linear-to-b from-[#6fa52b] to-[#3c6513] p-4 text-white shadow-[0_8px_20px_rgb(60_90_20/0.25)]"
            >
              <span className="text-xs font-semibold text-[#e4ff7a]">
                0{i + 1}
              </span>
              <h3 className="mt-1 leading-tight font-semibold">
                {step.title.join(" ")}
              </h3>
              <Icon
                className="mt-3 size-8 text-[#f2ffc4]"
                strokeWidth={1.4}
                aria-hidden
              />
              <p className="mt-2 text-sm leading-snug text-[#eef6d8]">
                {step.detail}
              </p>
            </li>
          );
        })}
      </ol>
      <ul className="grid grid-cols-2 gap-2.5">
        {systems.domains.map((domain) => {
          const Icon = DOMAIN_ICONS[domain.icon] ?? Layers;
          return (
            <li
              key={domain.icon}
              className="flex items-center gap-2.5 rounded-xl border border-line bg-surface/80 px-3 py-2.5 text-sm"
            >
              <Icon
                className="size-5 flex-none text-accent"
                strokeWidth={1.6}
                aria-hidden
              />
              {domain.label.join(" ")}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
