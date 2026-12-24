"use client";

import type { RefObject } from "react";
import { CalendarPlus, MapPin, Navigation, X } from "lucide-react";
import heroBg from "@/assets/hero/hero-bg.webp";
import { upcomingEvent as ev } from "@/data/event";

export type Variant = 1 | 2 | 3;

type CardProps = {
  status: string;
  onClose: () => void;
  closeRef: RefObject<HTMLButtonElement | null>;
};

const dialogProps = {
  role: "dialog",
  "aria-modal": true,
  "aria-labelledby": "event-pop-title",
  "aria-describedby": "event-pop-where",
  onClick: (e: React.MouseEvent) => e.stopPropagation(),
} as const;

export function Card({ variant, ...props }: CardProps & { variant: Variant }) {
  if (variant === 2) return <BillboardCard {...props} />;
  if (variant === 3) return <PosterCard {...props} />;
  return <TicketCard {...props} />;
}

function CloseButton({ onClose, closeRef, className = "" }: Omit<CardProps, "status"> & { className?: string }) {
  return (
    <button
      ref={closeRef}
      type="button"
      onClick={onClose}
      aria-label="Close"
      className={`absolute z-10 grid h-9 w-9 place-items-center transition focus-visible:outline focus-visible:outline-2 ${className}`}
    >
      <X size={20} />
    </button>
  );
}

function BigDate({ className = "", compact = false, large = false }: { className?: string; compact?: boolean; large?: boolean }) {
  // "22 – 24 Jan 2027" → big "22 – 24", then "Jan 2027"
  const range = ev.dateLabel.replace(/\s+[A-Za-z]{3}\s+\d{4}$/, "");
  const monthYear = ev.dateLabel.slice(range.length).trim();
  return (
    <p className={`whitespace-nowrap font-display font-bold uppercase leading-none ${className}`}>
      <span className={compact ? "text-[44px] sm:text-[46px]" : large ? "text-[44px] sm:text-[64px]" : "text-[44px] sm:text-[52px]"}>{range}</span>{" "}
      <span className={compact ? "text-[26px]" : large ? "text-[26px] sm:text-[36px]" : "text-[26px] sm:text-[30px]"}>{monthYear}</span>
    </p>
  );
}

function LiveDot({ color }: { color: string }) {
  return (
    <span className="relative flex h-2 w-2">
      <span className={`event-pop-ping absolute inline-flex h-full w-full rounded-full ${color}`} />
      <span className={`relative inline-flex h-2 w-2 rounded-full ${color}`} />
    </span>
  );
}

/* ── 1. Ticket: navy card, Hall / Stall as a tear-off ticket ───────────── */

function TicketCard({ status, onClose, closeRef }: CardProps) {
  return (
    <div
      {...dialogProps}
      className="event-pop-card relative w-full max-w-[460px] sm:max-w-[560px] overflow-hidden bg-primary text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-secondary/40 blur-3xl" />
      <div aria-hidden className="h-1.5 w-full bg-secondary" />

      <CloseButton onClose={onClose} closeRef={closeRef} className="right-3 top-4 text-white/70 hover:bg-white/10 hover:text-white focus-visible:outline-white" />

      <div className="relative px-6 pb-6 pt-6 sm:px-10 sm:pb-8 sm:pt-9">
        <p className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-blue-200 sm:text-xs">
          <LiveDot color="bg-blue-300" />
          {status}
        </p>

        <h2 id="event-pop-title" className="mt-3 font-display text-[26px] font-bold uppercase leading-[1.1] sm:text-[38px]">
          Meet us at <span className="text-blue-300">{ev.name}</span>
          <span className="block text-white/90">{ev.edition}</span>
        </h2>

        <BigDate large className="mt-5 text-white sm:mt-6" />

        <div id="event-pop-where" className="event-pop-ticket mt-5 sm:mt-6 grid grid-cols-[1fr_auto_1.35fr] items-stretch bg-white text-primary">
          <div className="px-4 py-4 text-center sm:px-5 sm:py-5">
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.25em] text-primary/60 sm:text-[11px]">Hall</p>
            <p className="font-display text-3xl font-bold leading-none sm:mt-1 sm:text-5xl">{ev.hall}</p>
          </div>
          <div aria-hidden className="relative w-px border-l-2 border-dashed border-primary/25">
            <span className="absolute -left-[9px] -top-2 h-4 w-4 rounded-full bg-primary" />
            <span className="absolute -bottom-2 -left-[9px] h-4 w-4 rounded-full bg-primary" />
          </div>
          <div className="bg-secondary px-4 py-4 text-center text-white sm:px-5 sm:py-5">
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.25em] text-white/75 sm:text-[11px]">Stall</p>
            <p className="whitespace-nowrap font-display text-3xl font-bold leading-none sm:mt-1 sm:text-5xl">{ev.stall}</p>
          </div>
        </div>

        <p className="mt-4 flex items-start gap-1.5 border-b border-white/10 pb-4 text-sm leading-snug text-white/85 sm:mt-5 sm:pb-5 sm:text-base">
          <MapPin size={15} className="mt-0.5 shrink-0 text-blue-300" />
          <span>{ev.venue}, {ev.city}</span>
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">
          <a href={ev.mapsUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-secondary px-4 py-3 font-display text-xs sm:py-4 sm:text-[13px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-blue-500">
            <Navigation size={15} /> Directions
          </a>
          <a href={ev.calendarUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border border-white/30 px-4 py-3 font-display text-xs sm:py-4 sm:text-[13px] font-bold uppercase tracking-[0.12em] text-white transition hover:border-white hover:bg-white/5">
            <CalendarPlus size={15} /> <span><span className="hidden sm:inline">Add to </span>calendar</span>
          </a>
        </div>

        <button type="button" onClick={onClose}
          className="mt-4 w-full text-center text-xs text-white/55 sm:text-sm underline-offset-4 transition hover:text-white hover:underline">
          Continue to website
        </button>
      </div>
    </div>
  );
}

/* ── 2. Billboard: black + safety-yellow site signage, giant numbers ───── */

const tape = {
  backgroundImage: "repeating-linear-gradient(-45deg, #FFC20E 0 14px, #111 14px 28px)",
};

function BillboardCard({ status, onClose, closeRef }: CardProps) {
  return (
    <div
      {...dialogProps}
      className="event-pop-card relative w-full max-w-[680px] overflow-hidden bg-[#0d0d0d] text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
    >
      <div aria-hidden className="event-pop-tape h-3 w-full" style={tape} />

      <CloseButton onClose={onClose} closeRef={closeRef} className="right-3 top-6 text-white/70 hover:bg-white/10 hover:text-white focus-visible:outline-[#FFC20E]" />

      <div className="grid gap-6 px-6 py-7 sm:grid-cols-[1.15fr_1fr] sm:gap-8 sm:px-9 sm:py-9">
        <div>
          <p className="inline-flex items-center gap-2 bg-[#FFC20E] px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-black">
            We&apos;re exhibiting
          </p>
          <h2 id="event-pop-title" className="mt-4 font-display text-2xl font-bold uppercase leading-tight sm:text-[28px]">
            {ev.name} <span className="text-[#FFC20E]">{ev.edition}</span>
          </h2>

          <BigDate compact className="mt-5 text-[#FFC20E]" />

          <div id="event-pop-where" className="event-pop-ticket mt-5 space-y-2 border-t border-white/10 pt-4">
            <p className="flex items-baseline gap-3 font-display font-bold uppercase leading-[0.9]">
              <span className="w-[4.5rem] text-xs tracking-[0.2em] text-white/50">Hall</span>
              <span className="text-[34px] text-white sm:text-[38px]">{ev.hall}</span>
            </p>
            <p className="flex items-baseline gap-3 font-display font-bold uppercase leading-[0.9]">
              <span className="w-[4.5rem] text-xs tracking-[0.2em] text-white/50">Stall</span>
              <span className="whitespace-nowrap text-[34px] text-white sm:text-[38px]">{ev.stall}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 border-t border-white/10 pt-5 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-12">
          <div className="space-y-4">
            <p className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFC20E]">
              <LiveDot color="bg-[#FFC20E]" /> {status}
            </p>
            <div>
              <p className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">Venue</p>
              <p className="mt-1 leading-snug text-white/85">{ev.venue}, {ev.city}</p>
            </div>
          </div>

          <div className="space-y-2.5">
            <a href={ev.mapsUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#FFC20E] px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.12em] text-black transition hover:bg-[#ffd34d]">
              <Navigation size={15} /> Get directions
            </a>
            <a href={ev.calendarUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border border-white/25 px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:border-white">
              <CalendarPlus size={15} /> Add to calendar
            </a>
            <button type="button" onClick={onClose}
              className="w-full pt-1 text-center text-xs text-white/50 transition hover:text-white">
              Continue to website
            </button>
          </div>
        </div>
      </div>

      <div aria-hidden className="event-pop-tape h-3 w-full" style={tape} />
    </div>
  );
}

/* ── 3. Poster: tall card over the site's hero photo, glass stall badge ── */

function PosterCard({ status, onClose, closeRef }: CardProps) {
  return (
    <div
      {...dialogProps}
      className="event-pop-card relative w-full max-w-[400px] overflow-hidden text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
    >
      <img src={heroBg.src} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#0a1440]/70 via-[#0a1440]/80 to-[#050b24]" />

      <CloseButton onClose={onClose} closeRef={closeRef} className="right-3 top-3 bg-black/30 text-white hover:bg-black/50 focus-visible:outline-white" />

      <div className="relative flex flex-col items-center px-6 pb-6 pt-8 text-center sm:px-8">
        <p className="font-display text-[11px] font-bold uppercase tracking-[0.3em] text-white/70">M-FORM × {ev.name}</p>
        <h2 id="event-pop-title" className="mt-3 font-display text-[28px] font-bold uppercase leading-[1.05]">
          Visit our stall
          <span className="block text-blue-300">{ev.edition}</span>
        </h2>

        <BigDate className="mt-5 text-white" />

        <div
          id="event-pop-where"
          className="event-pop-ticket mt-5 w-full border border-white/25 bg-white/10 px-5 py-4 backdrop-blur-md"
        >
          <div className="grid grid-cols-2 divide-x divide-white/20">
            <div>
              <p className="font-display text-[10px] font-bold uppercase tracking-[0.25em] text-white/60">Hall</p>
              <p className="font-display text-4xl font-bold leading-none">{ev.hall}</p>
            </div>
            <div>
              <p className="font-display text-[10px] font-bold uppercase tracking-[0.25em] text-white/60">Stall</p>
              <p className="whitespace-nowrap font-display text-4xl font-bold leading-none text-blue-300">{ev.stall}</p>
            </div>
          </div>
        </div>

        <p className="mt-5 flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-blue-200">
          <LiveDot color="bg-blue-300" /> {status}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-white/80">
          <MapPin size={14} className="text-blue-300" /> {ev.venue}, {ev.city}
        </p>

        <div className="mt-6 grid w-full grid-cols-2 gap-3">
          <a href={ev.mapsUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-white px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.12em] text-primary transition hover:bg-blue-50">
            <Navigation size={15} /> Directions
          </a>
          <a href={ev.calendarUrl} target="_blank" rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border border-white/40 px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:border-white hover:bg-white/10">
            <CalendarPlus size={15} /> Calendar
          </a>
        </div>
        <button type="button" onClick={onClose}
          className="mt-4 text-xs text-white/60 underline-offset-4 transition hover:text-white hover:underline">
          Continue to website
        </button>
      </div>
    </div>
  );
}
