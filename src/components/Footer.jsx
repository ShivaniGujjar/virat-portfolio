import { Mail, MessageCircle, Phone } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#FFF7F0] pb-10 pt-4 sm:pb-14 sm:pt-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid gap-5 rounded-3xl bg-[#FDECE2] p-5 sm:gap-6 sm:rounded-[2rem] sm:p-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <h2 className="font-poster-display text-3xl uppercase leading-none text-[#F05A28] sm:text-5xl lg:text-6xl">
              LET'S BUILD
            </h2>
            <p className="font-poster-script mt-0.5 text-2xl font-bold text-[#231815] sm:text-4xl">
              Something Amazing!
            </p>

            <div className="mt-4 flex flex-col gap-2.5 text-xs font-bold text-[#231815] sm:mt-5 sm:flex-row sm:flex-wrap sm:gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex w-fit max-w-full items-center gap-1.5 truncate rounded-full bg-white px-3.5 py-2 hover:text-[#F05A28]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#F05A28]" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <a
                href={`tel:+91${PROFILE.phone}`}
                className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-3.5 py-2 hover:text-[#F05A28]"
              >
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#F05A28]" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F9A8B8]/70 p-5 sm:rounded-3xl sm:p-6 md:col-span-5">
            <p className="font-poster-display text-base uppercase text-[#231815] sm:text-lg">
              HAVE A PROJECT IN MIND?
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#231815]/80">
              Send your poster idea, thumbnail brief, or raw reel clips directly on WhatsApp.
            </p>
            <a
              href={`https://wa.me/${PROFILE.whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F05A28] px-5 py-2.5 text-xs font-extrabold tracking-wider text-white transition hover:bg-[#231815] sm:w-auto"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              GET IN TOUCH →
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}