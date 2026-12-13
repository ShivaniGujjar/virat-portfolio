import { useState } from "react";
import { SKILLS_WITH_PERCENT } from "../data/portfolioData";

export default function Toolkit() {
  const [selectedCode, setSelectedCode] = useState("Ps");

  const activeTool =
    SKILLS_WITH_PERCENT.find((item) => item.code === selectedCode) ||
    SKILLS_WITH_PERCENT[0];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#FFF7F0] py-10 sm:py-16 lg:py-20"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#231815]/15 pb-5 sm:gap-6 sm:pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#F05A28]">
                CAPABILITIES & SOFTWARE
              </p>
              <span className="font-poster-script text-lg font-bold text-[#231815] sm:text-xl">
                · daily craft
              </span>
            </div>
            <h2 className="font-poster-display mt-1 text-3xl uppercase text-[#231815] sm:text-5xl">
              SKILLS & <span className="text-[#F05A28]">TOOLS</span>
            </h2>
          </div>

          
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {SKILLS_WITH_PERCENT.map((tool) => {
            const isActive = tool.code === selectedCode;

            return (
              <div
                key={tool.code}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedCode(tool.code)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedCode(tool.code);
                  }
                }}
                className={`group cursor-pointer rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 sm:p-5 ${
                  isActive
                    ? "border-[#F05A28] bg-[#FFF1E8] shadow-md shadow-[#F05A28]/10"
                    : "border-[#231815]/10 bg-white hover:border-[#F05A28]/45"
                }`}
              >
                <div className="flex items-center justify-between gap-2.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-poster-display text-base transition-colors sm:h-11 sm:w-11 sm:text-lg ${
                        isActive
                          ? "bg-[#F05A28] text-white"
                          : "bg-[#FDE6DC] text-[#F05A28] group-hover:bg-[#F05A28] group-hover:text-white"
                      }`}
                    >
                      {tool.code}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-extrabold text-[#231815]">
                        {tool.name}
                      </h3>
                      <p className="truncate text-[11px] font-medium text-[#7A665F]">
                        {tool.tag}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full bg-[#FDE6DC]/80 px-2.5 py-1 text-xs font-extrabold text-[#F05A28]">
                    {tool.percent}%
                  </span>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#4B3B35] sm:mt-3.5">
                  {tool.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}