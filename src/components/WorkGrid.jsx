import { useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { ALL_WORK_ITEMS, PROJECTS } from "../data/portfolioData";

const FILTERS = [
  { id: "ALL", label: "All Works (09)" },
  { id: "DESIGN", label: "Graphics & Posters" },
  { id: "MOTION", label: "Video & Motion" },
];

// Put remaining works (#05-#09) first so top 4 (#01-#04) don't repeat at the start
const BOTTOM_FIRST_IDS = ["05", "06", "07", "08", "09", "01", "02", "03", "04"];
const BOTTOM_ARCHIVE_ITEMS = BOTTOM_FIRST_IDS
  .map((id) => ALL_WORK_ITEMS.find((item) => item.id === id))
  .filter(Boolean);

export default function WorkGrid() {
  const [selected, setSelected] = useState(null);
  const [activeFilter, setActiveFilter] = useState("ALL");

  const filteredArchive = BOTTOM_ARCHIVE_ITEMS.filter((item) => {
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
    <section
      id="work"
      className="relative overflow-hidden bg-[#FFF7F0] py-8 sm:py-12"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-[2rem] bg-[#F05A28] p-6 text-white shadow-xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-poster-display text-2xl uppercase tracking-wide sm:text-3xl">
                SELECTED WORKS
              </h2>
              <p className="mt-0.5 text-xs font-medium text-white/85">
                Featured picks + full {ALL_WORK_ITEMS.length}-piece archive right below
              </p>
            </div>
            <a
              href="#full-archive"
              className="rounded-full border border-white/40 px-4 py-1.5 text-xs font-bold tracking-wider transition hover:bg-white hover:text-[#F05A28]"
            >
              VIEW ALL {ALL_WORK_ITEMS.length} ↓
            </a>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="group flex flex-col justify-between rounded-2xl bg-[#FFF7F0] p-3.5 text-left text-[#231815] transition duration-300 hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-extrabold tracking-wider text-[#F05A28]">
                    <span>{item.tag}</span>
                    <span>{item.id}</span>
                  </div>
                  <h3 className="font-poster-display mt-1 text-xl uppercase text-[#231815]">
                    {item.title}
                  </h3>
                  <p className="text-[11px] font-medium text-[#6B5852]">
                    {item.subtitle}
                  </p>
                </div>

                <div className="relative mt-3 aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-[#FDE6DC]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  {item.videoUrl && (
                    <span className="absolute bottom-2.5 left-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#231815]/85 text-white">
                      <Play className="h-3.5 w-3.5 fill-current" />
                    </span>
                  )}
                  <span className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#F05A28] text-white transition group-hover:bg-[#231815]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div
          id="full-archive"
          className="mt-8 rounded-[2rem] border border-[#F05A28]/20 bg-[#FDECE2] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#231815]/10 pb-5 md:flex-row md:items-center">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#F05A28]">
                MORE WORK · STARTING FROM #05
              </p>
              <h3 className="font-poster-display mt-0.5 text-2xl uppercase text-[#231815] sm:text-3xl">
                ALL CREATIVES & CUTS
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTERS.map((f) => {
                const active = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFilter(f.id)}
                    className={`rounded-full px-4 py-2 text-xs font-extrabold tracking-wide transition ${
                      active
                        ? "bg-[#231815] text-white"
                        : "bg-white/90 text-[#231815] hover:bg-[#F05A28] hover:text-white"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArchive.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={`group flex flex-col justify-between rounded-2xl border border-[#231815]/10 bg-white p-3.5 text-left transition duration-300 hover:-translate-y-1 hover:border-[#F05A28] ${
                  idx % 2 === 1 ? "lg:translate-y-1.5" : ""
                }`}
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-[#FFF7F0]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#231815]/85 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-white">
                    #{item.id} · {item.tag}
                  </span>
                </div>

                <div className="mt-3.5 flex items-end justify-between gap-2">
                  <div>
                    <h4 className="font-poster-display text-lg uppercase leading-tight text-[#231815] group-hover:text-[#F05A28]">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#6B5852]">
                      {item.tools}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FDE6DC] text-[#F05A28] transition group-hover:bg-[#F05A28] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231815]/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#FFF7F0] p-6 text-[#231815] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold tracking-wider text-[#F05A28]">
                  #{selected.id} · {selected.tag} · {selected.tools}
                </p>
                <h3 className="font-poster-display mt-1 text-3xl uppercase">
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FDE6DC] text-[#F05A28] hover:bg-[#F05A28] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 aspect-video w-full overflow-hidden rounded-2xl bg-[#231815]">
              {selected.videoUrl ? (
                <iframe
                  src={selected.videoUrl}
                  title={selected.title}
                  className="h-full w-full"
                  allowFullScreen
                />
              ) : (
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full object-contain"
                />
              )}
            </div>

            <p className="mt-4 text-sm text-[#4B3B35]">{selected.note}</p>
          </div>
        </div>
      )}
    </section>
  );
}