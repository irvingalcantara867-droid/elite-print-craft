import { Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

import img1 from "@/assets/1.jpeg";
import img2 from "@/assets/2.jpeg";
import img3 from "@/assets/3.jpeg";
import img4 from "@/assets/4.jpeg";
import img5 from "@/assets/5.jpeg";
import img6 from "@/assets/6.jpeg";
import img7 from "@/assets/7.jpeg";
import img8 from "@/assets/8.jpeg";
import img9 from "@/assets/9.jpeg";

const PORTFOLIO_PREVIEWS = [
  { src: img1, title: "Esfera navideña personalizada", category: "Corte láser · MDF" },
  { src: img2, title: "Organizador en acrílico cristal", category: "Acrílico · Vinil" },
  { src: img3, title: "Cruz decorativa calada", category: "Corte láser · Madera" },
  { src: img4, title: "Figuras coleccionables", category: "Impresión UV · Acrílico" },
  { src: img5, title: "Etiquetas de producto", category: "Impresión de etiquetas" },
  { src: img6, title: "Exhibidor de hilos", category: "Display POP" },
  { src: img7, title: "Exhibidores de piso", category: "Mobiliario POP" },
  { src: img8, title: "Exhibidor de mostrador", category: "Display POP" },
  { src: img9, title: "Display escenográfico", category: "Impresión UV · Acrílico" },
];

const INTERVAL_MS = 4500;

export default function Portfolio() {
  const total = PORTFOLIO_PREVIEWS.length;
  // Track the slide we came from so the cross-fade works in both directions
  const [{ currentIdx, prevIdx }, setSlides] = useState({ currentIdx: 0, prevIdx: total - 1 });
  const touchStartX = useRef<number | null>(null);

  const goTo = (idx: number) =>
    setSlides((s) => {
      const next = ((idx % total) + total) % total;
      return next === s.currentIdx ? s : { currentIdx: next, prevIdx: s.currentIdx };
    });
  const goNext = () => goTo(currentIdx + 1);
  const goPrev = () => goTo(currentIdx - 1);

  // Auto-advance; restarts whenever the slide changes (including manual navigation)
  useEffect(() => {
    const timer = setTimeout(() => {
      setSlides((s) => ({ currentIdx: (s.currentIdx + 1) % total, prevIdx: s.currentIdx }));
    }, INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [currentIdx, total]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) goNext();
    else goPrev();
  };

  const current = PORTFOLIO_PREVIEWS[currentIdx];

  return (
    <section id="portfolio" className="mx-auto max-w-7xl px-6 py-28 md:py-36">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        {/* Left Side: Text and CTA */}
        <div className="space-y-6 animate-[fade-up_.8s_ease-out]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold">— Portafolio</p>
            <h2 className="mt-4 font-serif text-4xl md:text-6xl leading-[1.05]">
              Nuestros
              <br />
              <span className="italic text-muted-foreground">Proyectos</span>
            </h2>
          </div>
          <p className="text-muted-foreground md:text-lg leading-relaxed max-w-xl">
            Explora nuestra galería de trabajos terminados donde fusionamos diseño, precisión y
            materiales premium. Cada pieza refleja nuestro compromiso con la excelencia en corte
            láser, grabado personalizado e impresión de alta definición.
          </p>
          <div className="pt-2">
            <Link
              to="/portafolio"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-gold)] transition-transform hover:scale-[1.03]"
            >
              Ver portafolio completo
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Right Side: Gallery showcase */}
        <div className="relative">
          <div
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            className="portfolio-stage group/stage relative -mx-2 aspect-[4/5] w-[calc(100%+1rem)] touch-pan-y select-none sm:mx-0 sm:aspect-[4/3] sm:w-full lg:aspect-[5/4] overflow-hidden rounded-3xl border border-gold/15 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
          >
            {PORTFOLIO_PREVIEWS.map((item, idx) => {
              // Memory optimization for Safari on iPhone:
              // Only render the active image and the one fading out to avoid bloating GPU memory
              const isCurrent = idx === currentIdx;
              const isPrev = idx === prevIdx;
              if (!isCurrent && !isPrev) return null;

              return (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                    isCurrent ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                >
                  {/* Ambient backdrop: the photo itself, blurred (desktop only) */}
                  <img
                    src={item.src}
                    alt=""
                    aria-hidden="true"
                    className="portfolio-backdrop absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(5,6,20,0.85)_100%)]" />

                  {/* Framed photo */}
                  <div className="absolute inset-0 flex items-center justify-center px-4 pt-5 pb-24 sm:px-14 sm:pt-8 sm:pb-24">
                    <img
                      src={item.src}
                      alt={`${item.title} — ${item.category}`}
                      className={`portfolio-photo max-h-full max-w-full rounded-xl object-contain ring-1 ring-white/10 shadow-[0_25px_60px_-10px_rgba(0,0,0,0.9)] transition-transform duration-[4500ms] ease-out ${
                        isCurrent ? "scale-100" : "scale-[1.03]"
                      }`}
                    />
                  </div>
                </div>
              );
            })}

            {/* Prev / next controls */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Proyecto anterior"
              className="absolute left-3 top-[42%] z-30 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-gold/30 bg-[rgba(5,6,20,0.65)] text-gold shadow-lg transition-all duration-300 hover:scale-110 hover:bg-gold hover:text-primary-foreground sm:h-11 sm:w-11 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/stage:opacity-100"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Proyecto siguiente"
              className="absolute right-3 top-[42%] z-30 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-gold/30 bg-[rgba(5,6,20,0.65)] text-gold shadow-lg transition-all duration-300 hover:scale-110 hover:bg-gold hover:text-primary-foreground sm:h-11 sm:w-11 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/stage:opacity-100"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Gold corner accents */}
            <span className="pointer-events-none absolute left-4 top-4 z-20 h-6 w-6 border-l border-t border-gold/50" />
            <span className="pointer-events-none absolute right-4 top-4 z-20 h-6 w-6 border-r border-t border-gold/50" />

            {/* Caption bar */}
            <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[rgba(5,6,20,0.95)] via-[rgba(5,6,20,0.7)] to-transparent px-6 pb-5 pt-10 sm:px-8">
              <div className="flex items-end justify-between gap-4">
                <div key={currentIdx} className="min-w-0 animate-[fade-up_.6s_ease-out]">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
                    {current.category}
                  </p>
                  <p className="mt-1 truncate font-serif text-lg text-foreground sm:text-xl">
                    {current.title}
                  </p>
                </div>
                <p className="shrink-0 font-serif text-sm tabular-nums text-muted-foreground">
                  <span className="text-foreground">{String(currentIdx + 1).padStart(2, "0")}</span>
                  <span className="mx-1.5 text-gold/60">/</span>
                  {String(total).padStart(2, "0")}
                </p>
              </div>

              {/* Progress indicators */}
              <div className="mt-2 flex gap-1.5">
                {PORTFOLIO_PREVIEWS.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Ver ${item.title}`}
                    className="relative flex-1 py-2"
                  >
                    <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/15">
                      <span
                        key={idx === currentIdx ? `active-${currentIdx}` : idx}
                        className={`absolute inset-y-0 left-0 rounded-full bg-gold ${
                          idx < currentIdx ? "w-full opacity-60" : "w-0"
                        } ${idx === currentIdx ? "portfolio-progress" : ""}`}
                        style={
                          idx === currentIdx ? { animationDuration: `${INTERVAL_MS}ms` } : undefined
                        }
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
