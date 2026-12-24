"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { upcomingEvent as ev } from "@/data/event";
import { Card, type Variant } from "./event-popup-cards";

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
  const [variant, setVariant] = useState<Variant>(1);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const now = Date.now();
    if (now > new Date(ev.endsAt).getTime()) return;
    setActive(true);
    setStatus(statusLabel(now));
    // Design preview: ?popup=1|2|3 (default 1)
    const v = Number(new URLSearchParams(location.search).get("popup"));
    if (v === 2 || v === 3) setVariant(v);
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
          className="event-pop-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#050b24]/80 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <Card variant={variant} status={status} onClose={close} closeRef={closeRef} />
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
