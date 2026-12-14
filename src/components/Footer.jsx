import { Mail, Phone } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="overflow-x-clip bg-[#FFF7F0] py-10 text-center sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <h2 className="font-poster-display text-3xl uppercase leading-none text-[#F05A28] sm:text-5xl lg:text-6xl">
          LET'S BUILD
        </h2>
        <p className="font-poster-script mt-0.5 text-2xl font-bold text-[#231815] sm:text-4xl">
          Something Amazing!
        </p>

        <div className="mt-4 flex flex-col items-center gap-2 text-xs font-bold text-[#231815] sm:mt-5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex max-w-full items-center justify-center gap-2 truncate rounded-full border border-[#231815]/10 bg-white px-3.5 py-2 shadow-2xs transition hover:border-[#F05A28] hover:text-[#F05A28]"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-[#F05A28]" />
            <span className="truncate">{PROFILE.email}</span>
          </a>
          <a
            href={`tel:+91${PROFILE.phone}`}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#231815]/10 bg-white px-3.5 py-2 shadow-2xs transition hover:border-[#F05A28] hover:text-[#F05A28]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-[#F05A28]" />
            <span className="tabular-nums">{PROFILE.phone}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}