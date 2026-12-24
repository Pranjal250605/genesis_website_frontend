import { useTranslation } from "react-i18next";
import { MapPin, Calendar, Check, Zap } from "lucide-react";
import { SectionHead, rich } from "@/components/ui/kit";
import ZentejVideo from "@/components/images/web/zentej.mp4";
import ZentejPoster from "@/components/images/web/zentej-poster.webp";
import ZentejLogo from "@/components/images/Zentej_logo_only.png";

/* ─── Gallery Images ─── */
import Img1 from "@/components/images/web/event-1.webp";
import Img2 from "@/components/images/web/event-2.webp";
import Img3 from "@/components/images/web/event-3.webp";
import Img4 from "@/components/images/web/event-4.webp";
import Img5 from "@/components/images/web/event-5.webp";
import Img6 from "@/components/images/web/event-6.webp";
import Img7 from "@/components/images/web/event-7.webp";
import Img8 from "@/components/images/web/event-8.webp";
import Img9 from "@/components/images/web/event-9.webp";

const galleryImages = [Img1, Img2, Img3, Img4, Img5, Img6, Img7, Img8, Img9];

/* ─── Timeline Data ─── */

interface TimelineNode {
  year: string;
  location: string;
  country: string;
  status: "completed" | "active" | "upcoming";
}

const timeline: TimelineNode[] = [
  {
    year: "2024",
    location: "Hokkaido University",
    country: "Japan",
    status: "completed",
  },
  {
    year: "2025",
    location: "IIT Ropar",
    country: "India",
    status: "completed",
  },
  {
    year: "2026",
    location: "IIT Mandi",
    country: "India",
    status: "completed",
  },
  {
    year: "IDEATHON",
    location: "IIT Mandi",
    country: "India",
    status: "active",
  },
];

/* ─── Component ─── */

export default function SignatureEvent() {
  const { t } = useTranslation();

  return (
    <section className="overflow-hidden bg-white">
      {/* Intro beside the event film */}
      <div className="wrap grid items-center gap-12 pt-20 sm:pt-28 lg:grid-cols-[6fr_6fr] lg:gap-16">
        <div>
          <span className="t-label mb-3">{t("signature_event_page.eyebrow")}</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <img loading="lazy" decoding="async" src={ZentejLogo} alt="ZenTej" className="-ml-5 h-24 w-auto object-contain sm:h-32" />
            <h2 className="t-display">{t("signature_event_page.title")}</h2>
          </div>
          <p className="t-lead mt-4">{t("signature_event_page.subtitle")}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2 text-[14px] font-bold text-white">
              <Zap size={15} strokeWidth={2} />
              {t("signature_event_page.badge_season")}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-navy px-5 py-2 text-[14px] font-bold text-navy">
              <Calendar size={15} strokeWidth={2} />
              {t("signature_event_page.badge_year")}
            </span>
          </div>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-[28px] bg-sky sm:rounded-[44px]">
          <video src={ZentejVideo} poster={ZentejPoster} autoPlay muted loop playsInline className="h-full w-full object-cover" />
        </div>
      </div>

      {/* Timeline */}
      <ol className="wrap mt-16 grid gap-y-8 sm:mt-20 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4">
        {timeline.map((node) => {
          const active = node.status === "active";
          return (
            <li key={node.year} className="relative border-l-2 border-line pl-7 sm:border-l-0 sm:border-t-2 sm:pl-0 sm:pr-6 sm:pt-8">
              <span className={`absolute -left-[13px] top-0 grid h-6 w-6 place-items-center rounded-full sm:-top-[13px] sm:left-0 ${active ? "bg-gold text-white" : "bg-navy text-white"}`}>
                {active ? <Zap size={13} strokeWidth={2.6} /> : <Check size={14} strokeWidth={3} />}
              </span>
              <span className={`block text-[26px] font-bold leading-tight sm:text-[30px] ${active ? "text-[#8a6613]" : "text-navy"}`}>{node.year}</span>
              <span className="mt-2 block text-base font-bold">{node.location}</span>
              <span className="mt-1 flex items-center gap-1.5 text-[14px] text-body">
                <MapPin size={14} strokeWidth={1.8} />
                {node.country}
              </span>
              <span className={`mt-3 inline-block rounded-full px-3.5 py-1 text-[13px] font-bold ${active ? "bg-[#fbf1d9] text-[#7a5a10]" : "bg-sky text-navy"}`}>
                {t(`signature_event_page.status.${node.status}`)}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Gallery */}
      <div className="py-20 sm:py-28">
        <div className="wrap">
          <SectionHead
            eyebrow={t("signature_event_page.gallery_eyebrow")}
            title={<span dangerouslySetInnerHTML={rich(t("signature_event_page.gallery_title"))} />}
          />
        </div>
        <div className="mt-10 overflow-hidden sm:mt-12">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[...galleryImages, ...galleryImages].map((src, i) => (
              <div key={i} className="group mr-4 h-40 w-60 shrink-0 overflow-hidden rounded-[24px] sm:mr-6 sm:h-72 sm:w-[440px]">
                <img fetchPriority="low" decoding="async"
                  src={src}
                  alt={`Event photo ${(i % galleryImages.length) + 1}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
