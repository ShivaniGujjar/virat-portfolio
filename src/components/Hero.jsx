import { ArrowRight } from "lucide-react";
import burgerImg from "../assets/burger.webp";
import nikeImg from "../assets/nike.webp";
import { HERO_PILLARS, PROFILE } from "../data/portfolioData";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-x-clip bg-[#FFF7F0] pt-5 pb-7 sm:pt-12 sm:pb-20"
    >
      <svg
        viewBox="0 0 600 600"
        className="pointer-events-none absolute -right-28 -top-20 h-[220px] w-[220px] text-[#F9B4C2]/55 sm:-right-24 sm:-top-16 sm:h-[420px] sm:w-[420px] lg:h-[520px] lg:w-[520px]"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M469,92C532,148,568,236,545,316C522,396,440,468,351,497C262,526,166,512,104,454C42,396,14,294,41,208C68,122,150,52,237,33C324,14,406,36,469,92Z" />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-poster-display text-4xl uppercase leading-[0.95] text-[#F05A28] sm:text-6xl md:text-[4.75rem] lg:text-[5.25rem]">
              {PROFILE.headlineLines[0]}
              <br />
              {PROFILE.headlineLines[1]}
              <br />
              <span className="text-[#231815]">{PROFILE.headlineLines[2]} </span>
              <span className="font-poster-script lowercase text-4xl font-bold text-[#F05A28] sm:text-7xl md:text-8xl">
                {PROFILE.scriptWord}
              </span>
            </h1>

            <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-[#4B3B35] sm:mt-6 sm:text-base">
              {PROFILE.intro}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3.5">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-[#F05A28] px-5 py-2.5 text-xs font-extrabold tracking-wider text-white transition hover:bg-[#231815] sm:px-6 sm:py-3"
              >
                VIEW WORK <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#about"
                className="rounded-full border border-[#231815]/20 bg-white px-4 py-2.5 text-xs font-bold tracking-wider text-[#231815] transition hover:border-[#F05A28] hover:text-[#F05A28] sm:px-5 sm:py-3"
              >
                ABOUT VIRAT
              </a>
            </div>
          </div>

          <div className="relative hidden w-full lg:col-span-5 lg:block">
            <div className="aspect-[4/4.4] overflow-hidden rounded-[2rem] border border-[#F05A28]/15 bg-[#FDECE2] shadow-md">
              <img
                src={nikeImg}
                alt="Featured Nike campaign creative by Virat"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        <div
          id="about"
          className="mt-6 grid overflow-hidden rounded-3xl border border-[#F05A28]/15 bg-[#FDECE2] sm:mt-20 sm:rounded-[2rem] md:grid-cols-12"
        >
          {/* Hidden on mobile, visible on md+ */}
          <div className="hidden w-full overflow-hidden md:col-span-4 md:block md:h-full">
            <img
              src={burgerImg}
              alt="Food and promo creative by Virat"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="p-4 sm:p-8 md:col-span-4 lg:p-10">
            <h2 className="font-poster-display text-2xl uppercase text-[#F05A28] sm:text-3xl">
              {PROFILE.aboutTitle}
            </h2>
            <p className="mt-1 text-[11px] font-extrabold tracking-wider text-[#231815]">
              {PROFILE.aboutRole}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[#4B3B35] sm:mt-3 sm:text-sm">
              {PROFILE.aboutText}
            </p>
            <p className="font-poster-script mt-2.5 text-lg font-bold text-[#231815] sm:mt-3 sm:text-2xl">
              — {PROFILE.shortName}
            </p>
          </div>

          {/* Hidden on mobile, visible on md+ */}
          <div className="hidden flex-col justify-center md:col-span-4 md:flex md:p-8 lg:p-10">
            <div className="flex flex-col justify-center divide-y divide-[#231815]/10 rounded-2xl bg-white/90 px-4 py-1.5">
              {HERO_PILLARS.map((pillar, index) => (
                <div
                  key={pillar}
                  className="flex items-center justify-between gap-2 py-2.5 text-xs font-bold text-[#231815]"
                >
                  <span className="leading-snug">{pillar}</span>
                  <span className="shrink-0 text-[11px] font-extrabold text-[#F05A28]">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}