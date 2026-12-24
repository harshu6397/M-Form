"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CalendarPlus, MapPin, Navigation, X } from "lucide-react";
import { upcomingEvent as ev } from "@/data/event";

const SEEN_KEY = `mform-event-seen:${ev.id}`;
const DAY = 24 * 60 * 60 * 1000;

/** "Starts in 29 days", "Starts tomorrow", "Happening now · Day 2" */
function statusLabel(now: number) {
  const start = new Date(ev.startsAt).getTime();
  if (now >= start) {
    const day = Math.floor((now - start) / DAY) + 1;
    return `Happening now · Day ${Math.min(day, 3)}`;
  }
  const days = Math.ceil((start - now) / DAY);
  if (days <= 1) return "Starts tomorrow";
  return `Starts in ${days} days`;
}

/**
 * Welcome popup announcing M-FORM's stall at an exhibition. Opens shortly
 * after the page loads, once per browser session, and never after the event
 * has ended. After it is closed a small chip stays in the corner to reopen it.
 */
export function EventPopup() {
  const [active, setActive] = useState(false); // event not over yet
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const now = Date.now();
    if (now > new Date(ev.endsAt).getTime()) return;
    setActive(true);
    setStatus(statusLabel(now));
    if (sessionStorage.getItem(SEEN_KEY)) return;
    const t = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(t);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    sessionStorage.setItem(SEEN_KEY, "1");
    lastFocus.current?.focus?.();
  }, []);

  const reopen = () => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(true);
  };

  // While open: lock page scroll, focus the close button, Esc closes.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  if (!active) return null;

  return (
    <>
      {open && (
        <div
          className="event-pop-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-[#050b24]/80 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-pop-title"
            aria-describedby="event-pop-where"
            className="event-pop-card relative w-full max-w-[460px] overflow-hidden bg-primary text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* blueprint grid + blue glow */}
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

            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-4 z-10 grid h-9 w-9 place-items-center text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <X size={20} />
            </button>

            <div className="relative px-6 pb-6 pt-6 sm:px-8 sm:pt-7">
              <p className="flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.22em] text-blue-200">
                <span className="relative flex h-2 w-2">
                  <span className="event-pop-ping absolute inline-flex h-full w-full rounded-full bg-blue-300" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-300" />
                </span>
                {status}
              </p>

              <h2 id="event-pop-title" className="mt-3 font-display text-[26px] font-bold uppercase leading-[1.1] sm:text-3xl">
                Meet us at <span className="text-blue-300">{ev.name}</span>
                <span className="block text-white/90">{ev.edition}</span>
              </h2>

              {/* The one-glance part: where to find us */}
              <div id="event-pop-where" className="event-pop-ticket mt-6 grid grid-cols-[1fr_auto_1.35fr] items-stretch bg-white text-primary">
                <div className="px-4 py-4 text-center sm:px-5">
                  <p className="font-display text-[10px] font-bold uppercase tracking-[0.25em] text-primary/60">Hall</p>
                  <p className="font-display text-5xl font-bold leading-none sm:text-6xl">{ev.hall}</p>
                </div>
                <div aria-hidden className="relative w-px border-l-2 border-dashed border-primary/25">
                  <span className="absolute -left-[9px] -top-2 h-4 w-4 rounded-full bg-primary" />
                  <span className="absolute -bottom-2 -left-[9px] h-4 w-4 rounded-full bg-primary" />
                </div>
                <div className="bg-secondary px-4 py-4 text-center text-white sm:px-5">
                  <p className="font-display text-[10px] font-bold uppercase tracking-[0.25em] text-white/75">Stall</p>
                  <p className="whitespace-nowrap font-display text-5xl font-bold leading-none sm:text-6xl">{ev.stall}</p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-white/10 py-4 text-sm">
                <div>
                  <dt className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">Dates</dt>
                  <dd className="mt-1 font-display text-base font-bold uppercase">{ev.dateLabel}</dd>
                </div>
                <div>
                  <dt className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">Venue</dt>
                  <dd className="mt-1 flex items-start gap-1.5 leading-snug text-white/90">
                    <MapPin size={14} className="mt-0.5 shrink-0 text-blue-300" />
                    <span>{ev.venue}, {ev.city}</span>
                  </dd>
                </div>
              </dl>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href={ev.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-secondary px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-blue-500"
                >
                  <Navigation size={15} /> Directions
                </a>
                <a
                  href={ev.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 border border-white/30 px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:border-white hover:bg-white/5"
                >
                  <CalendarPlus size={15} /> Add to calendar
                </a>
              </div>

              <button
                type="button"
                onClick={close}
                className="mt-4 w-full text-center text-xs text-white/55 underline-offset-4 transition hover:text-white hover:underline"
              >
                Continue to website
              </button>
            </div>
          </div>
        </div>
      )}

      {!open && (
        <button
          type="button"
          onClick={reopen}
          className="event-pop-chip fixed bottom-4 left-4 z-40 flex items-center gap-2.5 bg-primary py-2 pl-2 pr-4 text-left text-white shadow-lg ring-1 ring-white/15 transition hover:-translate-y-0.5"
          aria-label={`${ev.name} ${ev.edition}: Hall ${ev.hall}, Stall ${ev.stall}. Show details`}
        >
          <span className="bg-secondary px-2 py-1 font-display text-[10px] font-bold uppercase tracking-[0.15em]">{ev.name}</span>
          <span className="font-display text-xs font-bold uppercase tracking-wide">
            Hall {ev.hall} · Stall {ev.stall}
          </span>
        </button>
      )}
    </>
  );
}
