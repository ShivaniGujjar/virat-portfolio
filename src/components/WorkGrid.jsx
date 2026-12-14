import { useLayoutEffect, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
} from "lucide-react";
import { ALL_WORK_ITEMS, PROJECTS } from "../data/portfolioData";

const FILTERS = [
  { id: "ALL", label: "All (09)" },
  { id: "DESIGN", label: "Posters" },
  { id: "MOTION", label: "Motion" },
];

const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

/*
  "Magnet" easing: scroll progress is bent so each card lingers near the
  centre and moves faster in between. Monotonic, and magnet(i) === i, so
  jump-to-card maths stays exact.
*/
function magnet(pos) {
  const i = Math.floor(pos);
  const f = pos - i;
  const s = f * f * (3 - 2 * f);
  return i + f * 0.4 + s * 0.6;
}

export default function WorkGrid() {
  const [isMobile, setIsMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [activeFilter, setActiveFilter] = useState("ALL");

  const total = PROJECTS.length;

  // Per-frame work happens through refs, not React state.
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const imgRefs = useRef([]);
  const dimRefs = useRef([]);
  const progressRef = useRef(null);

  const currentRef = useRef(0);
  const lastActiveRef = useRef(-1);
  const rafRef = useRef(0);
  const runningRef = useRef(false);
  const reducedRef = useRef(false);
  const kickRef = useRef(() => {});
  const dragRef = useRef({ down: false, x: 0, moved: false });

  /* ---- breakpoint + reduced-motion flags ---- */
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setIsMobile(mq.matches);
      reducedRef.current = rm.matches;
      kickRef.current();
    };
    sync();
    mq.addEventListener("change", sync);
    rm.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      rm.removeEventListener("change", sync);
    };
  }, []);

  /* ---- scroll-driven fan animation ---- */
  useLayoutEffect(() => {
    const cfg = isMobile
      ? { spreadX: 118, spreadRotate: 6.5, maxVis: 2.3, arc: 8 }
      : { spreadX: 180, spreadRotate: 8.5, maxVis: 2.6, arc: 11 };

    const readTarget = () => {
      const el = trackRef.current;
      if (!el || total <= 1) return 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const scrollable = Math.max(rect.height - vh * 0.78, 1);
      const progress = clamp((vh * 0.14 - rect.top) / scrollable, 0, 1);
      return magnet(progress * (total - 1));
    };

    const paint = (pos) => {
      for (let idx = 0; idx < total; idx++) {
        const card = cardRefs.current[idx];
        if (!card) continue;

        const d = idx - pos;
        const ad = Math.abs(d);
        const dc = clamp(d, -3, 3);

        const x = dc * cfg.spreadX;
        const y = Math.min(ad * ad * cfg.arc, 46); // cards drop along an arc
        const rot = dc * cfg.spreadRotate;
        const scale = Math.max(0.74, 1 - ad * 0.12);
        const fade = clamp(cfg.maxVis - ad, 0, 1); // only fades in the last unit

        card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`;
        card.style.opacity = String(fade);
        card.style.zIndex = String(100 - Math.round(ad * 10));
        card.style.visibility = fade < 0.02 ? "hidden" : "visible";
        card.style.pointerEvents = fade < 0.5 ? "none" : "auto";

        const dim = dimRefs.current[idx];
        if (dim) dim.style.opacity = String(Math.min(0.5, ad * 0.3));

        const img = imgRefs.current[idx];
        if (img && !reducedRef.current) {
          img.style.transform = `translate3d(${-d * 6}%, 0, 0) scale(1.14)`;
        }
      }

      if (progressRef.current) {
        const pct = total > 1 ? clamp((pos / (total - 1)) * 100, 0, 100) : 100;
        progressRef.current.style.width = `${pct}%`;
      }

      const idx = clamp(Math.round(pos), 0, total - 1);
      if (idx !== lastActiveRef.current) {
        lastActiveRef.current = idx;
        setActiveIndex(idx);
      }
    };

    // Frame-rate independent smoothing; the loop sleeps once settled.
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const target = readTarget();
      const diff = target - currentRef.current;

      if (reducedRef.current || Math.abs(diff) < 0.0005) {
        currentRef.current = target;
      } else {
        currentRef.current += diff * (1 - Math.exp(-dt * 9));
      }

      paint(currentRef.current);

      if (currentRef.current === target) {
        runningRef.current = false;
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (runningRef.current) return;
      runningRef.current = true;
      last = performance.now();
      rafRef.current = requestAnimationFrame(tick);
    };
    kickRef.current = kick;

    currentRef.current = readTarget();
    paint(currentRef.current);

    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick, { passive: true });

    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      cancelAnimationFrame(rafRef.current);
      runningRef.current = false;
    };
  }, [total, isMobile]);

  /* ---- modal: Esc to close + lock page scroll ---- */
  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected]);

  function scrollToCard(targetIdx) {
    const clamped = clamp(targetIdx, 0, total - 1);
    const el = trackRef.current;
    if (!el || total <= 1) return;

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const scrollable = Math.max(rect.height - vh * 0.78, 1);
    const pageTop = window.scrollY + rect.top;
    const targetScrollY =
      pageTop - vh * 0.14 + (clamped / (total - 1)) * scrollable;

    window.scrollTo({
      top: targetScrollY,
      behavior: reducedRef.current ? "auto" : "smooth",
    });
  }

  /* ---- swipe / drag on the stage ---- */
  const onStageDown = (e) => {
    dragRef.current = { down: true, x: e.clientX, moved: false };
  };
  const onStageMove = (e) => {
    const d = dragRef.current;
    if (d.down && Math.abs(e.clientX - d.x) > 10) d.moved = true;
  };
  const onStageUp = (e) => {
    const d = dragRef.current;
    if (!d.down) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 50) {
      scrollToCard(Math.round(currentRef.current) + (dx < 0 ? 1 : -1));
    }
    d.down = false;
    setTimeout(() => {
      dragRef.current.moved = false;
    }, 0);
  };
  const onStageKey = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToCard(Math.round(currentRef.current) + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToCard(Math.round(currentRef.current) - 1);
    }
  };

  const filteredArchive = ALL_WORK_ITEMS.filter((item) => {
    if (activeFilter === "ALL") return true;
    if (activeFilter === "MOTION") {
      return (
        item.tag.includes("VIDEO") ||
        item.tag.includes("MOTION") ||
        item.tools.toLowerCase().includes("premiere") ||
        item.tools.toLowerCase().includes("after effects")
      );
    }
    return (
      !item.tag.includes("VIDEO") &&
      !item.tag.includes("MOTION") &&
      !item.tools.toLowerCase().includes("premiere")
    );
  });

  return (
    <section id="work" className="relative bg-[#FFF7F0] py-5 sm:py-12">
      <div className="relative z-10 mx-auto max-w-6xl px-3.5 sm:px-8">
        {/* Scroll-driven fanned gallery */}
        <div
          ref={trackRef}
          style={{
            minHeight: `${Math.max(
              total * (isMobile ? 42 : 48),
              isMobile ? 150 : 175
            )}vh`,
          }}
          className="relative"
        >
          <div className="sticky top-14 overflow-hidden rounded-3xl bg-[#F05A28] p-4 text-white shadow-xl sm:top-20 sm:rounded-[2rem] sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,247,240,0.22)_0%,transparent_66%)]"
            />

            <span
              aria-hidden="true"
              className="font-poster-display pointer-events-none absolute -bottom-4 left-4 select-none text-[6rem] leading-none text-white/[0.12] sm:-bottom-12 sm:left-10 sm:text-[14rem]"
            >
              0{activeIndex + 1}
            </span>

            {/* Header */}
            <div className="relative z-10 border-b border-white/20 pb-3 sm:pb-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-poster-display text-xl uppercase tracking-wide sm:text-3xl">
                  SELECTED WORKS
                </h2>

                <div className="flex items-center gap-1.5 sm:gap-2">
                  <div className="hidden items-center gap-1 rounded-full bg-[#231815]/25 p-1 md:flex">
                    {PROJECTS.map((proj, idx) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => scrollToCard(idx)}
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold transition-colors duration-300 ${
                          idx === activeIndex
                            ? "bg-[#FFF7F0] text-[#231815]"
                            : "text-white/80 hover:text-white"
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>

                  <a
                    href="#full-archive"
                    className="inline-flex items-center gap-1 rounded-full border border-white/50 bg-white/10 px-3 py-1 text-[11px] font-extrabold tracking-wider text-white transition hover:bg-[#FFF7F0] hover:text-[#231815] sm:px-4 sm:py-1.5 sm:text-xs"
                  >
                    <span>ALL {ALL_WORK_ITEMS.length}</span>
                    <span>↓</span>
                  </a>
                </div>
              </div>

              <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#231815]/20 sm:mt-3.5 sm:h-1.5">
                <div
                  ref={progressRef}
                  className="h-full w-0 rounded-full bg-[#FFF7F0]"
                />
              </div>
            </div>

            {/* Fan stage */}
            <div className="relative z-10 mt-4 flex flex-col items-center sm:mt-6">
              <div
                role="group"
                aria-roledescription="carousel"
                aria-label="Selected works"
                tabIndex={0}
                onKeyDown={onStageKey}
                onPointerDown={onStageDown}
                onPointerMove={onStageMove}
                onPointerUp={onStageUp}
                onPointerCancel={() => {
                  dragRef.current.down = false;
                  dragRef.current.moved = false;
                }}
                className="relative flex h-[315px] w-full touch-pan-y select-none items-center justify-center rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:h-[460px]"
              >
                {PROJECTS.map((item, idx) => (
                  <div
                    key={item.id}
                    ref={(el) => (cardRefs.current[idx] = el)}
                    onClick={() => {
                      if (dragRef.current.moved) return;
                      if (Math.round(currentRef.current) === idx) {
                        setSelected(item);
                      } else {
                        scrollToCard(idx);
                      }
                    }}
                    aria-hidden={idx !== activeIndex ? "true" : undefined}
                    style={{ willChange: "transform, opacity" }}
                    className="group absolute h-[285px] w-[230px] cursor-pointer overflow-hidden rounded-2xl bg-[#FDE6DC] shadow-[0_22px_44px_rgba(35,24,21,0.32)] [backface-visibility:hidden] sm:h-[420px] sm:w-[345px] sm:rounded-[2rem]"
                  >
                    <img
                      ref={(el) => (imgRefs.current[idx] = el)}
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full object-cover will-change-transform"
                      style={{ transform: "scale(1.14)" }}
                    />

                    {/* depth: side cards are dimmed instead of see-through */}
                    <div
                      ref={(el) => (dimRefs.current[idx] = el)}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#231815]"
                      style={{ opacity: 0 }}
                    />

                    {item.videoUrl && (
                      <span className="absolute bottom-2.5 left-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#231815]/85 text-white shadow-md sm:bottom-3 sm:left-3 sm:h-9 sm:w-9">
                        <Play className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" />
                      </span>
                    )}

                    <span
                      className={`absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full shadow-md transition-colors duration-300 sm:bottom-3 sm:right-3 sm:h-9 sm:w-9 ${
                        idx === activeIndex
                          ? "bg-[#F05A28] text-white group-hover:bg-[#231815]"
                          : "bg-[#231815]/75 text-white"
                      }`}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                  </div>
                ))}
              </div>

              {/* Controls + dots */}
              <div className="mt-3 flex items-center gap-2.5 sm:mt-4 sm:gap-3">
                <button
                  type="button"
                  onClick={() => scrollToCard(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#231815]/30 text-white transition hover:bg-[#FFF7F0] hover:text-[#231815] disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-2">
                  {PROJECTS.map((proj, idx) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => scrollToCard(idx)}
                      aria-label={`View project ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-500 ease-out sm:h-2.5 ${
                        idx === activeIndex
                          ? "w-7 bg-[#FFF7F0] sm:w-8"
                          : "w-2 bg-white/40 hover:bg-white/75 sm:w-2.5"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => scrollToCard(activeIndex + 1)}
                  disabled={activeIndex === total - 1}
                  aria-label="Next project"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#231815]/30 text-white transition hover:bg-[#FFF7F0] hover:text-[#231815] disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* All works gallery (unchanged) */}
        <div
          id="full-archive"
          className="mt-6 rounded-3xl border border-[#231815]/10 bg-[#FDECE2] p-4 sm:mt-10 sm:rounded-[2rem] sm:p-8"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h3 className="font-poster-display text-2xl uppercase tracking-wide text-[#231815] sm:text-3xl">
              ALL WORKS
            </h3>

            <div className="flex items-center gap-1.5">
              {FILTERS.map((f) => {
                const active = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFilter(f.id)}
                    className={`rounded-full px-3 py-1.5 text-xs font-extrabold tracking-wide transition sm:px-4 ${
                      active
                        ? "bg-[#231815] text-white"
                        : "bg-white text-[#231815] hover:bg-[#F05A28] hover:text-white"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:grid-cols-3 sm:gap-5">
            {filteredArchive.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="group overflow-hidden rounded-2xl bg-white p-1.5 text-left shadow-xs transition duration-300 hover:-translate-y-1 hover:shadow-md sm:rounded-3xl sm:p-2.5"
              >
                <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-[#FFF7F0] sm:rounded-2xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {item.videoUrl && (
                    <span className="absolute bottom-2 left-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#231815]/85 text-white">
                      <Play className="h-3 w-3 fill-current" />
                    </span>
                  )}
                </div>

                <p className="font-poster-display mt-2 truncate px-1 text-sm uppercase tracking-wide text-[#231815] group-hover:text-[#F05A28] sm:mt-2.5 sm:text-base">
                  {item.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {selected && (
        <div
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231815]/70 p-3 backdrop-blur-xs sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#231815]/15 bg-[#FFF7F0] p-4 text-[#231815] shadow-2xl sm:rounded-[2rem] sm:p-7"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#231815]/10 pb-3.5 sm:gap-4 sm:pb-4">
              <div className="min-w-0">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#F05A28]">
                  {selected.tag} · {selected.tools}
                </p>
                <h3 className="font-poster-display mt-1 text-2xl uppercase leading-none text-[#231815] sm:text-4xl">
                  {selected.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#6B5852]">
                  {selected.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#231815]/15 bg-white text-[#231815] transition hover:border-[#F05A28] hover:bg-[#F05A28] hover:text-white sm:h-10 sm:w-10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 rounded-2xl border border-[#231815]/10 bg-[#FDECE2] p-3 sm:mt-5 sm:p-6">
              {selected.videoUrl ? (
                <div className="aspect-video w-full overflow-hidden rounded-xl bg-[#231815]">
                  <iframe
                    src={selected.videoUrl}
                    title={selected.title}
                    className="h-full w-full"
                    allowFullScreen
                  />
                </div>
              ) : (
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="mx-auto max-h-[55vh] w-auto rounded-xl object-contain shadow-sm sm:max-h-[58vh]"
                />
              )}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#4B3B35] sm:text-sm">
              {selected.note}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}