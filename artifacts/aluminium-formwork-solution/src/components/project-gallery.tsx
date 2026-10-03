import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type ProjectPhoto = { src: string; description: string; position?: string };

export function ProjectGallery({ title, photos, category, badgeClassName }: {
  title: string;
  photos: ProjectPhoto[];
  category: string;
  badgeClassName: string;
}) {
  const [active, setActive] = useState(0);
  const activeIndex = active % photos.length;
  const touchStart = useRef<number | null>(null);
  const move = (direction: number) => setActive(index => (index + direction + photos.length) % photos.length);

  return (
    <div
      className="relative aspect-[4/3] w-full overflow-hidden bg-primary mb-3"
      role="region"
      aria-label={`${title} project photos`}
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      onTouchStart={event => { touchStart.current = event.touches[0].clientX; }}
      onTouchEnd={event => {
        if (touchStart.current !== null) {
          const distance = touchStart.current - event.changedTouches[0].clientX;
          if (Math.abs(distance) > 40) move(distance > 0 ? 1 : -1);
        }
        touchStart.current = null;
      }}
    >
      <img
        src={photos[activeIndex].src}
        alt={`${title} — ${photos[activeIndex].description}`}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: photos[activeIndex].position ?? "center" }}
        loading="lazy"
        decoding="async"
      />
      <span className={`absolute top-3 left-3 text-[10px] font-display font-bold uppercase tracking-widest px-2 py-1 ${badgeClassName}`}>
        {category}
      </span>
      <button
        type="button"
        aria-label={`Previous ${title} photo`}
        onClick={() => move(-1)}
        className="absolute left-2 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center bg-black/60 text-white hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <ChevronLeft size={22} aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label={`Next ${title} photo`}
        onClick={() => move(1)}
        className="absolute right-2 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center bg-black/60 text-white hover:bg-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
      >
        <ChevronRight size={22} aria-hidden="true" />
      </button>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-black/70 px-3 py-1">
        <div className="flex items-center">
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              aria-label={`Show ${title} photo ${index + 1}: ${photo.description}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setActive(index)}
              className="flex h-8 w-7 items-center justify-center"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${index === activeIndex ? "bg-white" : "bg-white/40"}`} />
            </button>
          ))}
        </div>
        <span className="text-xs text-white tabular-nums" aria-live="polite" aria-atomic="true">
          {activeIndex + 1} / {photos.length}
        </span>
      </div>
    </div>
  );
}