"use client";

import type { RefObject } from "react";
import { CalendarPlus, MapPin, Navigation, X } from "lucide-react";
import acetechLogo from "@/assets/brand/acetech-logo.webp";
import { upcomingEvent as ev } from "@/data/event";

type CardProps = {
  status: string;
  onClose: () => void;
  closeRef: RefObject<HTMLButtonElement | null>;
};

const dialogProps = {
  role: "dialog",
  tabIndex: -1,
  "aria-modal": true,
  "aria-labelledby": "event-pop-title",
  "aria-describedby": "event-pop-where",
  onClick: (e: React.MouseEvent) => e.stopPropagation(),
} as const;

/** The popup card: navy ticket with dates, Hall / Stall and venue. */
export function Card(props: CardProps) {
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

function BigDate({ className = "" }: { className?: string }) {
  // "22 – 24 Jan 2027" → big "22 – 24", then "Jan 2027"
  const range = ev.dateLabel.replace(/\s+[A-Za-z]{3}\s+\d{4}$/, "");
  const monthYear = ev.dateLabel.slice(range.length).trim();
  return (
    <p className={`whitespace-nowrap font-display font-bold uppercase leading-none ${className}`}>
      <span className="text-[44px] sm:text-[64px]">{range}</span>{" "}
      <span className="text-[26px] sm:text-[36px]">{monthYear}</span>
    </p>
  );
}

/**
 * "Hyderabad ki pehchaan": the Charminar, drawn here (not copied from the
 * ACETECH banner) so it is crisp at any size. Uses the current text colour;
 * the arches are cut out so the card shows through.
 */
function Charminar({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 46" className={className} role="img" aria-label="Charminar, Hyderabad" fill="currentColor">
      <defs>
        <mask id="charminar-cutouts">
          <rect width="40" height="46" fill="#fff" />
          {/* big central arch */}
          <path d="M13.5 46V31Q13.5 26.5 20 23.5Q26.5 26.5 26.5 31V46Z" fill="#000" />
          {/* row of small arches */}
          <path d="M11 22.5v-2.2a1.5 1.5 0 0 1 3 0v2.2zM16.5 22.5v-2.2a1.5 1.5 0 0 1 3 0v2.2zM20.5 22.5v-2.2a1.5 1.5 0 0 1 3 0v2.2zM26 22.5v-2.2a1.5 1.5 0 0 1 3 0v2.2z" fill="#000" />
        </mask>
      </defs>
      <g mask="url(#charminar-cutouts)">
        {/* left minaret: spire, dome, shaft, balconies */}
        <rect x="4.4" y="0" width="1.2" height="4.5" />
        <circle cx="5" cy="7.2" r="3.2" />
        <rect x="2.6" y="9" width="4.8" height="37" />
        <rect x="1.2" y="16" width="7.6" height="1.6" />
        <rect x="1.2" y="25" width="7.6" height="1.6" />
        <rect x="1.2" y="34" width="7.6" height="1.6" />
        {/* right minaret */}
        <rect x="34.4" y="0" width="1.2" height="4.5" />
        <circle cx="35" cy="7.2" r="3.2" />
        <rect x="32.6" y="9" width="4.8" height="37" />
        <rect x="31.2" y="16" width="7.6" height="1.6" />
        <rect x="31.2" y="25" width="7.6" height="1.6" />
        <rect x="31.2" y="34" width="7.6" height="1.6" />
        {/* parapet, gallery and main body */}
        <rect x="7.4" y="13.2" width="25.2" height="1.4" />
        <rect x="8.4" y="15.6" width="23.2" height="2.2" />
        <rect x="7.4" y="18.6" width="25.2" height="27.4" />
      </g>
    </svg>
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

/* Navy card, Hall / Stall as a tear-off ticket */

function TicketCard({ status, onClose, closeRef }: CardProps) {
  return (
    <div
      {...dialogProps}
      className="event-pop-card relative w-full outline-none max-w-[460px] sm:max-w-[560px] overflow-hidden bg-primary text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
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

      <div className="relative px-5 pb-6 pt-6 sm:px-10 sm:pb-8 sm:pt-9">
        <p className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-blue-200 sm:text-xs">
          <LiveDot color="bg-blue-300" />
          {status}
        </p>

        <h2 id="event-pop-title" className="mt-3 whitespace-nowrap font-display text-[20px] font-bold uppercase leading-[1.15] sm:text-[33px]">
          <span className="block">
            We&apos;re exhibiting at <span className="text-blue-300">{ev.name}</span>
          </span>
          <span className="flex items-end gap-2 text-white/90 sm:gap-3">
            {ev.edition}
            <Charminar className="h-8 w-auto shrink-0 text-blue-300 sm:h-11" />
          </span>
        </h2>

        <BigDate className="mt-5 text-white sm:mt-6" />

        <div id="event-pop-where" className="event-pop-ticket mt-5 sm:mt-6">
          <div className="flex items-center justify-center bg-white px-6 py-3 sm:py-4">
            <img
              src={acetechLogo.src}
              alt={`${ev.name} logo`}
              width={acetechLogo.width}
              height={acetechLogo.height}
              className="h-20 w-auto sm:h-28"
            />
          </div>
          <div className="grid grid-cols-2 text-center">
            <div className="border-b border-l border-white/20 px-4 py-2.5 sm:py-3">
              <span className="font-display text-[10px] font-bold uppercase tracking-[0.25em] text-white/60 sm:text-[11px]">Hall</span>{" "}
              <span className="ml-1 font-display text-2xl font-bold leading-none sm:text-[28px]">{ev.hall}</span>
            </div>
            <div className="bg-secondary px-4 py-2.5 sm:py-3">
              <span className="font-display text-[10px] font-bold uppercase tracking-[0.25em] text-white/75 sm:text-[11px]">Stall</span>{" "}
              <span className="ml-1 whitespace-nowrap font-display text-2xl font-bold leading-none sm:text-[28px]">{ev.stall}</span>
            </div>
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
