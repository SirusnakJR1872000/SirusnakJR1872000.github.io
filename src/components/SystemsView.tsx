"use client";

import { type ReactNode, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Box,
  ChartNoAxesColumnIncreasing,
  CodeXml,
  Layers,
  Link2,
  type LucideIcon,
  Network,
  Rocket,
  Search,
  Zap,
} from "lucide-react";
import { animate, MotionConfig, motion, useInView } from "motion/react";
import { SystemsLab, SystemsLabCompact } from "@/components/SystemsLab";
import { site } from "@/content/site";

const { systems, journey } = site;
const EASE = [0.32, 0.72, 0, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const onView = (delay: number) => ({
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.8, delay, ease: EASE },
});

const HIGHLIGHT_ICONS: Record<string, LucideIcon> = {
  code: CodeXml,
  zap: Zap,
  rocket: Rocket,
};
const TIMELINE_ICONS = [Box, ChartNoAxesColumnIncreasing, Layers, Network];

const glass =
  "border border-white/80 bg-linear-to-b from-[#fffdf7]/90 to-[#f7f1e3]/80 shadow-[0_16px_36px_rgb(70_60_25/0.08),inset_0_1px_0_#fff] backdrop-blur-sm";

// ---- Intro ----

function Intro() {
  return (
    <div>
      <motion.div {...rise(0.15)}>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition hover:-translate-x-0.5 hover:text-accent"
        >
          <ArrowLeft className="size-4" aria-hidden /> Back to home
        </Link>
      </motion.div>

      <motion.span
        {...rise(0.25)}
        className="mt-5 inline-flex items-center gap-2.5 rounded-full xl:mt-[1.5vw] xl:py-[0.45vw] xl:text-[clamp(0.85rem,0.95vw,1rem)] border border-accent/35 bg-[#fffdf5]/80 px-5 py-2 font-medium shadow-[0_4px_12px_rgb(70_60_25/0.06)]"
      >
        <Layers className="size-5 text-accent" aria-hidden />
        {systems.eyebrow}
      </motion.span>

      <motion.h1
        {...rise(0.35)}
        className="mt-5 font-serif text-[clamp(2.3rem,2.75vw,3.15rem)] xl:mt-[1.3vw] xl:text-[2.75vw] leading-[1.06] font-medium tracking-tight"
      >
        {systems.heading.lines.map((line) => (
          <span key={line} className="block xl:whitespace-nowrap">
            {line}
          </span>
        ))}
        <em className="block font-semibold text-accent">
          {systems.heading.emphasis}
        </em>
      </motion.h1>

      <motion.span
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, delay: 0.6, ease: EASE }}
        className="mt-6 block h-0.5 w-40 origin-left xl:mt-[1.4vw] bg-linear-to-r from-accent to-transparent"
        aria-hidden
      />

      <motion.p
        {...rise(0.5)}
        className="mt-5 max-w-[34rem] text-[1.02rem] leading-relaxed text-ink-soft xl:mt-[1.3vw] xl:text-[clamp(0.82rem,0.98vw,1.05rem)] xl:leading-[1.55]"
      >
        {systems.summary}
      </motion.p>

      <ul className="mt-6 grid grid-cols-3 gap-3 xl:mt-[1.5vw] xl:gap-[0.75vw]">
        {systems.highlights.map(({ value, label, note, icon }, i) => {
          const Icon = HIGHLIGHT_ICONS[icon] ?? CodeXml;
          const long = value.length > 4;
          return (
            <motion.li
              key={label}
              {...rise(0.6 + i * 0.1)}
              className={`group rounded-[22px] px-4 py-3.5 xl:px-[0.9vw] xl:py-[0.85vw] transition duration-500 ease-apple hover:-translate-y-1 hover:shadow-[0_20px_40px_rgb(92_125_40/0.18)] ${glass}`}
            >
              <Icon
                className="size-6 text-accent transition-transform xl:size-[1.45vw] duration-500 group-hover:scale-110"
                strokeWidth={1.6}
                aria-hidden
              />
              <strong
                className={`mt-2 block font-semibold ${
                  long
                    ? "text-[clamp(0.8rem,0.95vw,1.05rem)] leading-tight"
                    : "font-serif text-[2rem] leading-none xl:text-[clamp(1.5rem,1.95vw,2.1rem)]"
                }`}
              >
                {value}
              </strong>
              <span className="mt-1 block text-[0.82rem] leading-tight text-ink-soft xl:text-[clamp(0.7rem,0.82vw,0.85rem)]">
                {label}
              </span>
              {note && (
                <span className="block text-[0.7rem] leading-tight text-ink-muted">
                  ({note})
                </span>
              )}
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

// ---- Journey ----

function JourneyLabel() {
  return (
    <motion.p
      {...onView(0)}
      className="flex items-start gap-4 font-serif text-[clamp(1.6rem,2vw,2.1rem)] leading-tight font-medium italic"
    >
      <span className="mt-[0.6em] h-0.5 w-9 flex-none bg-accent" aria-hidden />
      <span>
        {systems.journeyLabel[0]}
        <br />
        {systems.journeyLabel[1]}
      </span>
    </motion.p>
  );
}

function Timeline() {
  const last = systems.timeline.length - 1;
  return (
    <div className="relative">
      {/* The track the years sit on */}
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: EASE }}
        className="absolute top-[9px] right-0 left-0 hidden h-0.5 origin-left bg-linear-to-r from-accent/35 via-accent/60 to-accent/40 md:block"
        aria-hidden
      >
        <span className="absolute inset-y-[-2px] left-0 w-24 animate-lab-sweep rounded-full bg-linear-to-r from-transparent via-[#d8f46a] to-transparent blur-[1px] motion-reduce:hidden" />
      </motion.span>

      {/* The line sweeps in from below the journey label */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-[10px] right-full hidden h-24 w-[5%] overflow-visible xl:block"
        aria-hidden
      >
        <path
          d="M100 0 C55 0 45 20 0 100"
          fill="none"
          stroke="rgb(74 94 35 / 0.35)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <ol className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-4 md:gap-4">
        {systems.timeline.map((item, i) => {
          const Icon = TIMELINE_ICONS[i] ?? Box;
          const milestone = journey.milestones[i];
          const current = i === last;
          return (
            <motion.li
              key={item.year}
              {...onView(0.2 + i * 0.12)}
              className="group relative md:pt-10"
              tabIndex={0}
            >
              <span
                className="absolute top-0 left-[3.4rem] hidden size-5 place-items-center md:grid"
                aria-hidden
              >
                {current && (
                  <span className="absolute -inset-1.5 animate-glow rounded-full bg-[#d7ec6e]/70 blur-[5px] motion-reduce:animate-none" />
                )}
                <span
                  className={`relative rounded-full transition-transform duration-300 group-hover:scale-125 ${
                    current
                      ? "size-5 border-[3px] border-[#d8f46a] bg-[#fffdf2]"
                      : "size-3.5 bg-accent shadow-[0_0_0_4px_rgb(74_94_35/0.18)]"
                  }`}
                />
              </span>

              <div className="flex gap-3.5">
                <Icon
                  className="mt-1 size-8 flex-none text-accent transition-transform duration-300 group-hover:-translate-y-0.5"
                  strokeWidth={1.4}
                  aria-hidden
                />
                <div>
                  <p className="font-serif text-[1.35rem] leading-tight font-semibold">
                    {item.year}
                  </p>
                  <p className="text-[0.95rem] leading-snug text-ink-soft">
                    {item.title}
                    <br />({item.note})
                  </p>
                </div>
              </div>

              {/* What that year produced */}
              {milestone && (
                <div className="pointer-events-none absolute bottom-[calc(100%+0.5rem)] left-0 z-20 w-64 translate-y-1 rounded-xl border border-[#cfe98a] bg-[#fffdf3] px-4 py-3 opacity-0 shadow-[0_14px_30px_rgb(60_80_20/0.18)] transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  <p className="text-sm font-semibold">{milestone.title}</p>
                  <p className="mt-0.5 text-sm text-accent">
                    {milestone.impact}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {milestone.tools.join(" · ")}
                  </p>
                </div>
              )}
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

// ---- Impact and stack ----

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, to]);

  return <span ref={ref}>{to}</span>;
}

function Impact() {
  return (
    <motion.section
      {...onView(0.1)}
      className={`rounded-[28px] px-6 py-6 lg:px-9 ${glass}`}
    >
      <h2 className="flex items-center gap-3 font-serif text-[1.5rem] font-medium">
        <ChartNoAxesColumnIncreasing
          className="size-7 text-accent"
          strokeWidth={2}
          aria-hidden
        />
        {systems.impactLabel}
      </h2>
      <ul className="mt-5 grid gap-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#d4ccb8]">
        {systems.impact.map(({ value, trend, label, note }) => {
          const Arrow = trend === "down" ? ArrowDown : ArrowUp;
          return (
            <li key={label} className="sm:px-5 sm:first:pl-1 sm:last:pr-0">
              <p className="flex items-center gap-1.5 font-serif text-[2.2rem] leading-none font-semibold">
                <Arrow
                  className="size-6 text-accent"
                  strokeWidth={2}
                  aria-hidden
                />
                <span>
                  <CountUp to={value} />%
                </span>
              </p>
              <p className="mt-2 text-[0.95rem] leading-snug text-ink-soft">
                {label}
                <br />
                <span className="text-ink-muted">({note})</span>
              </p>
            </li>
          );
        })}
      </ul>
    </motion.section>
  );
}

function PythonLogo() {
  const d =
    "M15.9 3c-6.4 0-6 2.8-6 2.8V9h6.2v1H7.4S3.3 9.5 3.3 16s3.6 6.3 3.6 6.3H9v-3s-.1-3.6 3.5-3.6h6s3.4.1 3.4-3.3V6.4S22.4 3 15.9 3zm-3.3 1.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z";
  return (
    <svg viewBox="0 0 32 32" className="size-9" aria-hidden>
      <path d={d} fill="#3776ab" />
      <path d={d} fill="#ffcf3f" transform="rotate(180 16 16)" />
    </svg>
  );
}

function AwsLogo() {
  return (
    <svg viewBox="0 0 48 32" className="h-8 w-11" aria-hidden>
      <text
        x="24"
        y="17"
        textAnchor="middle"
        fontSize="16"
        fontWeight="700"
        fontFamily="Arial, Helvetica, sans-serif"
        fill="#232f3e"
      >
        aws
      </text>
      <path
        d="M9 21.5c8 5 22 5 29 0"
        fill="none"
        stroke="#ff9900"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M34.5 19.5l4 1.8-2.2 3.6"
        fill="none"
        stroke="#ff9900"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkLogo() {
  return (
    <svg viewBox="0 0 32 32" className="size-9" aria-hidden>
      <path
        d="M16 3l3.2 8.6 9.1.4-7.1 5.7 2.4 8.8L16 21.4l-7.6 5.1 2.4-8.8L3.7 12l9.1-.4z"
        fill="#e25a1c"
      />
    </svg>
  );
}

function Wordmark({ text, colour }: { text: string; colour: string }) {
  return (
    <span
      className="font-sans text-[0.95rem] font-extrabold tracking-tight"
      style={{ color: colour }}
    >
      {text}
    </span>
  );
}

const LOGOS: Record<string, { name: string; mark: ReactNode }> = {
  python: { name: "Python", mark: <PythonLogo /> },
  pyspark: { name: "PySpark", mark: <SparkLogo /> },
  xgboost: { name: "XGBoost", mark: <Wordmark text="XGB" colour="#1a6fb5" /> },
  langchain: {
    name: "LangChain",
    mark: (
      <Link2 className="size-8 text-[#1c3c3c]" strokeWidth={2.2} aria-hidden />
    ),
  },
  faiss: {
    name: "FAISS",
    mark: (
      <Search className="size-7 text-[#0467df]" strokeWidth={2.4} aria-hidden />
    ),
  },
  aws: { name: "AWS", mark: <AwsLogo /> },
};

function Stack() {
  return (
    <motion.section
      {...onView(0.2)}
      className={`rounded-[28px] px-6 py-6 lg:px-8 ${glass}`}
    >
      <h2 className="flex items-center gap-3 font-serif text-[1.5rem] font-medium">
        <Layers className="size-7 text-accent" strokeWidth={1.6} aria-hidden />
        {systems.stackLabel}
      </h2>
      <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {systems.stack.map((key, i) => {
          const logo = LOGOS[key];
          if (!logo) return null;
          return (
            <motion.li
              key={key}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.07, ease: EASE }}
              className="group flex flex-col items-center"
              title={logo.name}
            >
              <span className="grid aspect-square w-full max-w-[68px] place-items-center rounded-2xl border border-white bg-linear-to-b from-white to-[#f6f1e4] shadow-[0_8px_18px_rgb(70_60_25/0.1),inset_0_1px_0_#fff] transition duration-300 ease-apple group-hover:-translate-y-1 group-hover:shadow-[0_14px_26px_rgb(92_125_40/0.22)]">
                {logo.mark}
              </span>
              <span className="sr-only">{logo.name}</span>
            </motion.li>
          );
        })}
      </ul>
    </motion.section>
  );
}

// ---- Brain in a glass globe ----

const GLOBE_FADE =
  "linear-gradient(to bottom, transparent 0%, #000 14%), linear-gradient(to left, transparent 0%, #000 14%)";

function BrainGlobe() {
  return (
    <motion.div {...onView(0.1)} className="relative w-full">
      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
      <img
        src="/images/systems/globe.webp"
        alt=""
        width={370}
        height={241}
        loading="lazy"
        className="block h-auto w-full"
        style={{
          maskImage: GLOBE_FADE,
          WebkitMaskImage: GLOBE_FADE,
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />
      {/* The brain glows softly */}
      <span
        className="pointer-events-none absolute top-[10%] left-[30%] h-[52%] w-[46%] animate-glow rounded-full bg-[radial-gradient(closest-side,rgb(225_255_110/0.5),transparent)] mix-blend-screen motion-reduce:animate-none"
        aria-hidden
      />
    </motion.div>
  );
}

// ---- The page ----

const BACKDROP = [
  "radial-gradient(45% 55% at 8% 12%, rgb(255 250 240 / 0.95), transparent 70%)",
  "linear-gradient(180deg, #fcf3e6 0%, #f6ecdd 58%, #ece1cf 100%)",
].join(",");

export function SystemsView() {
  return (
    <MotionConfig reducedMotion="user">
      <main
        className="relative isolate min-h-dvh overflow-hidden text-ink"
        style={{ background: BACKDROP }}
      >
        <div className="mx-auto max-w-[1720px] px-4 pt-6 pb-12 sm:px-[3vw] xl:grid xl:max-w-none xl:grid-cols-[minmax(0,26fr)_minmax(0,74fr)] xl:gap-x-[2vw] xl:gap-y-5">
          <div className="xl:col-start-1 xl:row-start-1 xl:pt-1">
            <Intro />
          </div>

          {/* The lab runs off the top and right edges, as in a scene */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
            className="mt-10 max-sm:-mx-4 xl:col-start-2 xl:row-start-1 xl:-mt-6 xl:-mr-[3vw]"
          >
            <SystemsLab />
            <div className="mt-6 px-4 sm:hidden">
              <SystemsLabCompact />
            </div>
          </motion.div>

          <div className="mt-14 xl:col-start-1 xl:row-start-2 xl:mt-0 xl:self-center">
            <JourneyLabel />
          </div>

          <div className="mt-8 xl:col-start-2 xl:row-start-2 xl:mt-0 xl:self-center">
            <Timeline />
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.45fr_1fr] xl:col-start-2 xl:row-start-3 xl:mt-0">
            <Impact />
            <Stack />
          </div>

          <div className="mt-10 xl:col-start-1 xl:row-start-3 xl:mt-0 xl:-mb-12 xl:-ml-[3vw] xl:self-end">
            <div className="max-w-[380px] max-xl:mx-auto">
              <BrainGlobe />
            </div>
          </div>
        </div>

        {/* The card that opened this page fades away */}
        <div
          className="pointer-events-none fixed inset-0 z-50 animate-veil bg-[#3a4f19]"
          aria-hidden
        />
      </main>
    </MotionConfig>
  );
}
