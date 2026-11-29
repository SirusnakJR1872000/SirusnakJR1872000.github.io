import { Inter } from "next/font/google";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SocialCard } from "@/components/SocialCard";
import { site } from "@/content/site";

const { social, links } = site;

// The profile card is set in Inter, like the app it shows.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

/** "Beyond the Code": a short note and the photo with the spinning Instagram card. */
export function SocialSection({ className = "" }: { className?: string }) {
  return (
    <section
      id="social"
      className={`${inter.variable} grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] ${className}`}
    >
      <Reveal>
        <p className="flex items-center gap-5 font-serif text-xl font-semibold tracking-[0.2em] text-accent uppercase">
          <span className="h-px w-12 bg-accent" aria-hidden />
          {social.eyebrow}
        </p>
        <h2 className="mt-8 font-serif text-[clamp(2.3rem,4vw,3.9rem)] leading-[1.1] font-medium tracking-[-0.015em]">
          {social.heading.lead}{" "}
          <em className="text-accent">{social.heading.emphasis}</em>
        </h2>
        <p className="mt-5 max-w-[27em] text-[clamp(1rem,1.2vw,1.17rem)] leading-[1.55] text-ink-soft">
          {social.summary}
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href={links.instagram}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-[58px] items-center justify-center gap-3 rounded-[10px] bg-accent px-8 text-[1.15rem] font-semibold text-canvas shadow-[0_8px_20px_rgb(74_94_35/0.22)] transition hover:-translate-y-0.5 hover:bg-accent-strong"
          >
            <InstagramIcon className="size-5" aria-hidden />
            {social.cta}
          </a>
          {[
            { href: links.linkedin, name: "LinkedIn", Icon: LinkedinIcon },
            { href: links.github, name: "GitHub", Icon: GithubIcon },
          ].map(({ href, name, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              className="grid size-[58px] place-items-center rounded-[10px] border border-[#cfc4b4] bg-canvas/60 transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
            >
              <Icon className="size-5" aria-hidden />
            </a>
          ))}
        </div>
        <p className="mt-5 text-sm tracking-[0.12em] text-ink-muted">
          {social.handle}
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mx-auto w-full max-w-[620px]">
        <SocialCard />
      </Reveal>
    </section>
  );
}
