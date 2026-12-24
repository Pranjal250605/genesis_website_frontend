import { useTranslation } from "react-i18next";
import {
  Brain,
  Bot,
  BarChart3,
  FlaskConical,
} from "lucide-react";
import { PageHero, SectionHead, rich } from "@/components/ui/kit";
import IitMandiImg from "@/components/images/web/logo-iit-mandi.webp";
import IitRoparImg from "@/components/images/web/logo-iit-ropar.webp";
import StateHealth from "@/components/images/State-Health-Society-Bihar-Vacancy (1).jpg";
import Iskcon from "@/components/images/web/logo-iskcon.webp";
import TpcLogo from "@/components/images/tpcDcMO6EeUxpMd8ygs48Aem1pO1752661194034_200x200.png";
import Regvis from "@/components/images/web/logo-reagvis.webp";

const academicPartners = [IitMandiImg, IitRoparImg, StateHealth, Iskcon, TpcLogo, Regvis];

/* ─── Data ─── */

interface DefenceArea {
  icon: React.ElementType;
  label: string;
  code: string;
  description: string;
}

/* ─── Component ─── */

export default function ImpactInnovation() {
  const { t } = useTranslation();

  const defenceAreas: DefenceArea[] = [
    { icon: Brain, label: t("impact_page.defence_areas.ai.label"), code: "GEN-D01", description: t("impact_page.defence_areas.ai.description") },
    { icon: Bot, label: t("impact_page.defence_areas.autonomous.label"), code: "GEN-D02", description: t("impact_page.defence_areas.autonomous.description") },
    { icon: BarChart3, label: t("impact_page.defence_areas.data.label"), code: "GEN-D03", description: t("impact_page.defence_areas.data.description") },
    { icon: FlaskConical, label: t("impact_page.defence_areas.research.label"), code: "GEN-D04", description: t("impact_page.defence_areas.research.description") },
  ];

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={t("impact_page.eyebrow")}
        title={<span dangerouslySetInnerHTML={rich(t("impact_page.title"))} />}
        sub={t("impact_page.subtitle")}
      />

      {/* Academic partners */}
      <section className="overflow-hidden pb-20 pt-12 sm:pb-28">
        <div className="wrap">
          <SectionHead
            eyebrow={t("impact_page.partners_eyebrow")}
            title={<span dangerouslySetInnerHTML={rich(t("impact_page.partners_title"))} />}
          />
        </div>
        <div className="mt-10 overflow-hidden border-y border-line">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[...academicPartners, ...academicPartners].map((src, i) => (
              <div key={i} className="grid h-36 w-56 shrink-0 place-items-center border-r border-line px-8 sm:h-48 sm:w-80 sm:px-12">
                <img fetchPriority="low" decoding="async" src={src} alt={`Partner ${(i % academicPartners.length) + 1}`} className="max-h-20 max-w-full object-contain sm:max-h-28" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Defence and consultancy */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead
              eyebrow={t("impact_page.defence_eyebrow")}
              title={<span dangerouslySetInnerHTML={rich(t("impact_page.defence_title"))} />}
              sub={t("impact_page.defence_subtitle")}
            />
            <ul className="mt-8 border-t border-navy">
              {(t("impact_page.defence_tags", { returnObjects: true }) as string[]).map((label) => (
                <li key={label} className="border-b border-line py-3.5 text-[15px] font-bold text-navy">{label}</li>
              ))}
            </ul>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
            {defenceAreas.map((area) => (
              <article key={area.label} className="card p-7 sm:p-8">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-sky text-navy">
                  <area.icon size={28} strokeWidth={1.6} />
                </span>
                <h3 className="mt-6 text-lg font-bold leading-[1.5]">{area.label}</h3>
                <p className="mt-3 text-[15px] leading-[1.9] text-body">{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
