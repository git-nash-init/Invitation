"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import type { Template } from "@/lib/templates";
import { DESIGN_CARDS, type DesignCardSpec } from "@/lib/design-cards";
import { previewPoster, previewVideo } from "@/lib/showcase";

/**
 * Preview videos are fetched one step at a time, not all at once. Two start as soon as their
 * cards come into view; each further one starts only when an earlier one has its first frame
 * (or has failed). Nothing waits on a timer, so there is no fixed gap between steps.
 */
const PRELOAD_AT_ONCE = 2;
type PreloadJob = { video: HTMLVideoElement; begun: boolean; settle: () => void };
const preloadQueue: PreloadJob[] = [];
let preloading = 0;

function startNextPreload() {
  while (preloading < PRELOAD_AT_ONCE && preloadQueue.length) {
    const job = preloadQueue.shift();
    if (!job) return;
    job.begun = true;
    preloading++;
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      job.video.removeEventListener("loadeddata", done);
      job.video.removeEventListener("error", done);
      preloading--;
      startNextPreload();
    };
    job.settle = done;
    job.video.addEventListener("loadeddata", done);
    job.video.addEventListener("error", done);
    job.video.preload = "auto";
    job.video.load();
  }
}

/** Queues a card's video for its turn. Returns a cancel for when the card leaves the page. */
function queuePreload(video: HTMLVideoElement): () => void {
  const job: PreloadJob = { video, begun: false, settle: () => {} };
  preloadQueue.push(job);
  startNextPreload();
  return () => {
    const at = preloadQueue.indexOf(job);
    if (at !== -1) preloadQueue.splice(at, 1);
    if (job.begun) job.settle();
  };
}

const STARS: [number, number, number][] = [
  [8, 14, 0.5], [18, 32, 0.35], [27, 9, 0.4], [41, 22, 0.3], [56, 12, 0.45],
  [64, 30, 0.3], [77, 18, 0.5], [88, 8, 0.35], [93, 34, 0.4], [12, 52, 0.3],
  [31, 46, 0.4], [86, 50, 0.3], [6, 70, 0.35], [94, 66, 0.4],
];

function MiniPhone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative aspect-[9/19.2] rounded-[4.8cqw] bg-[#161215] p-[1.2cqw] ring-1 ring-white/20 ${className}`}>
      <div className="pointer-events-none absolute top-[2cqw] left-1/2 z-10 h-[1.4cqw] w-[26%] -translate-x-1/2 rounded-full bg-[#0a080a]" />
      <div className="relative h-full w-full overflow-hidden rounded-[3.8cqw] bg-black">
        {children}
      </div>
    </div>
  );
}

/** Dual-phone hover card with script watermark, mood label and fanned phone mockups. */
function DualPhoneCard({
  template,
  card,
  priority,
}: {
  template: Template;
  card: DesignCardSpec;
  priority?: boolean;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const elRef = useRef<HTMLAnchorElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const v = video.current;
    const el = elRef.current;
    if (!v || !el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let cancel: (() => void) | null = null;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        cancel = queuePreload(v);
        io.disconnect();
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (cancel) cancel();
    };
  }, []);

  const play = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };
  const stop = () => {
    const v = video.current;
    setLive(false);
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <Link
      ref={elRef}
      href={`/preview/${template.slug}`}
      onPointerEnter={play}
      onPointerLeave={stop}
      onBlur={stop}
      style={{ backgroundColor: card.bg }}
      className="@container group relative block h-full overflow-hidden rounded-[28px] shadow-[0_14px_40px_-14px_rgba(42,11,22,0.16)] ring-1 ring-[rgba(107,15,43,0.1)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_26px_60px_-16px_rgba(42,11,22,0.28)] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-rose"
    >
      {card.marathiFrame && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-[34cqw] bottom-[40cqw]">
            <Image src="/images/cards/marathi-frame-pillars-2.webp" alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-fill" />
          </div>
          <div className="absolute inset-x-0 top-0" style={{ aspectRatio: "864 / 506" }}>
            <Image src="/images/cards/marathi-frame-arch.webp" alt="" fill sizes="(max-width: 640px) 100vw, 33vw" />
          </div>
          <div className="absolute inset-x-0 bottom-0" style={{ aspectRatio: "864 / 569" }}>
            <Image src="/images/cards/marathi-frame-lamps-3.webp" alt="" fill sizes="(max-width: 640px) 100vw, 33vw" />
          </div>
        </div>
      )}

      {card.stars && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#0d1540]">
          <div
            className="absolute inset-x-0 top-0 h-[45%]"
            style={{
              background: "#050925",
              maskImage: "linear-gradient(to bottom, #000, transparent)",
              WebkitMaskImage: "linear-gradient(to bottom, #000, transparent)",
            }}
          />
          {STARS.map(([x, y, size], idx) => (
            <span
              key={idx}
              className="kk-star absolute rounded-full bg-white"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: `${3 * size}cqw`,
                height: `${3 * size}cqw`,
                animationDelay: `${(idx % 5) * 0.6}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Faint regional script watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-[4cqw] -right-[2cqw] text-[34cqw] leading-none select-none"
        style={{
          fontFamily: card.nativeFont,
          color: card.stars ? "#f3d48b" : card.dark ? "#ffffff" : "#2a0b16",
          opacity: card.stars ? 0.14 : 0.09,
        }}
      >
        {card.native}
      </span>

      <div className="relative flex aspect-[4/4.6] flex-col sm:aspect-[4/4.3]">
        {/* Top badges */}
        <div className="relative z-10 flex items-start justify-start gap-1.5 p-[5cqw]">
          {card.badge && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-2.5 py-1 text-[12px] font-semibold text-[#2a0b16] shadow-sm backdrop-blur">
              <span
                className={`size-1.5 rounded-full ${card.badge === "New" ? "bg-[#e8582a]" : "bg-[#b7791f]"}`}
                aria-hidden="true"
              />
              {card.badge}
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[12px] font-medium text-[#2a0b16] shadow-sm backdrop-blur">
            {card.occasion}
          </span>
        </div>

        {/* Dual overlapping tilted phone frames that fan apart on hover */}
        <div className="relative flex-1">
          <div className="absolute top-[2%] left-1/2 w-[34cqw] opacity-95 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] translate-x-[calc(-50%+18%)] translate-y-[6%] rotate-[7deg] group-hover:translate-x-[calc(-50%+34%)] group-hover:translate-y-[2%] group-hover:rotate-[12deg]">
            <MiniPhone className="shadow-[0_20px_40px_-12px_rgba(0,0,0,0.4)]">
              <Image
                src={template.cover_path}
                alt={`${card.name} invitation preview`}
                fill
                priority={priority}
                sizes="(min-width: 1024px) 15vw, (min-width: 640px) 22vw, 40vw"
                className="object-cover"
              />
            </MiniPhone>
          </div>

          <div className="absolute top-[6%] left-1/2 w-[36cqw] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] translate-x-[calc(-50%-14%)] rotate-[-4deg] group-hover:translate-x-[calc(-50%-26%)] group-hover:-translate-y-[4%] group-hover:rotate-[-8deg]">
            <MiniPhone className="shadow-[0_32px_54px_-16px_rgba(0,0,0,0.55)]">
              <Image
                src={previewPoster(template.slug)}
                alt={`${card.name} opening screen`}
                fill
                priority={priority}
                sizes="(min-width: 1024px) 16vw, (min-width: 640px) 24vw, 42vw"
                className="object-cover"
              />
              <video
                ref={video}
                src={previewVideo(template.slug)}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
                onPlaying={() => setLive(true)}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
                  live ? "opacity-100" : "opacity-0"
                }`}
              />
            </MiniPhone>
          </div>
        </div>

        {/* Footer gradient, mood, script title, and animated View design pill */}
        <div
          className={`relative z-10 flex items-end justify-between gap-3 p-[5cqw] pt-[14cqw] ${
            card.dark ? "bg-gradient-to-t from-black/60 via-black/30 to-transparent" : ""
          }`}
          style={
            card.dark
              ? undefined
              : { background: `linear-gradient(to top, ${card.bg} 36%, ${card.bg}d9 66%, transparent)` }
          }
        >
          <div className="min-w-0">
            <p
              className={`truncate text-[11px] font-semibold tracking-[0.06em] uppercase sm:text-[12px] ${
                card.dark ? "text-white/80" : "text-[#2a0b16]/65"
              }`}
            >
              {card.mood}
            </p>
            <h3
              className={`mt-1 truncate text-[11cqw] leading-[1.02] ${
                card.dark ? "text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.45)]" : ""
              }`}
              style={{
                fontFamily: card.scriptFont,
                color: card.dark ? undefined : card.accent,
              }}
            >
              {card.name}
            </h3>
          </div>
          <span
            className={`shrink-0 rounded-full px-3.5 py-2 text-[13px] font-semibold opacity-0 translate-y-2 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 ${
              card.dark ? "bg-white text-[#2a0b16]" : "bg-[#2a0b16] text-white"
            }`}
          >
            View design →
          </span>
        </div>
      </div>
    </Link>
  );
}

/**
 * An arch-framed card (or dual-phone card for designs with a DesignCardSpec).
 */
export function TemplateCard({ template, priority }: { template: Template; priority?: boolean }) {
  const cardSpec = DESIGN_CARDS[template.slug];
  if (cardSpec) {
    return <DualPhoneCard template={template} card={cardSpec} priority={priority} />;
  }
  return <ArchCard template={template} priority={priority} />;
}

function ArchCard({ template, priority }: { template: Template; priority?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const card = useRef<HTMLAnchorElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const v = video.current;
    const el = card.current;
    if (!v || !el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let cancel: (() => void) | null = null;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        cancel = queuePreload(v);
        io.disconnect();
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (cancel) cancel();
    };
  }, []);

  const play = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };
  const stop = () => {
    const v = video.current;
    setLive(false);
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <Link
      ref={card}
      href={`/preview/${template.slug}`}
      onPointerEnter={play}
      onPointerLeave={stop}
      onBlur={stop}
      className="glass glass-interactive group flex h-full flex-col overflow-hidden rounded-[28px] p-3 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-rose"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[18px] bg-[#fdf3e0] ring-1 ring-[rgba(183,121,31,0.35)]">
        <Image
          src={template.cover_path}
          alt={`${template.name} invitation`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <video
          ref={video}
          src={previewVideo(template.slug)}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onPlaying={() => setLive(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
            live ? "opacity-100" : "opacity-0"
          }`}
        />
        <span
          className={`absolute bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#2a0610]/80 px-3.5 py-1.5 text-[12px] font-semibold text-[#fff4e2] backdrop-blur transition-opacity duration-200 ${
            live ? "opacity-0" : "opacity-100"
          }`}
        >
          <Play size={12} fill="currentColor" aria-hidden="true" />
          Live preview
        </span>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <p className="eyebrow !text-[11px]">{template.category}</p>
        <h3 className="display mt-2 text-[28px] leading-[1.1]">{template.name}</h3>
        <ul className="mt-3 grid gap-1.5 text-[14px] leading-5 text-text-2">
          {template.bullets.slice(0, 2).map((b) => (
            <li key={b} className="flex gap-2">
              <span className="mt-[7px] size-1.5 shrink-0 rotate-45 bg-seal" aria-hidden="true" />
              {b}
            </li>
          ))}
        </ul>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[15px] font-semibold text-maroon transition-transform duration-200 group-hover:translate-x-1">
          Customize this design
          <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
