import { useTranslation } from "react-i18next";
import { useIsMobile } from "@/lib/useIsMobile";
import { PageHero, SectionHead, rich } from "@/components/ui/kit";

import { ClipboardCheck, UsersRound, Workflow, ShieldCheck, ChevronRight, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import outsourcingBg from "@/components/images/outsourcing.webp";
import gxBg from "@/components/images/web/gx.webp";
import takakoImg from "@/components/images/web/takako.webp";
import reskillinggxImg from "@/components/images/web/reskilling-gx.webp";

interface ServiceCardData {
  number: string;
  title: string;
  desc: string;
  list: string[];
  footer: string;
}


interface ServicesProps {
  onNavigate?: (page: "gx-training" | "gx-brochure" | "contact-us") => void
}

export default function Services({ onNavigate }: ServicesProps) {
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  const services: ServiceCardData[] = [
    {
      number: t("services_page.cards.sales.number"),
      title: t("services_page.cards.sales.title"),
      desc: t("services_page.cards.sales.desc"),
      list: t("services_page.cards.sales.list", { returnObjects: true }) as string[],
      footer: t("services_page.cards.sales.footer"),
    },
    {
      number: t("services_page.cards.reskilling.number"),
      title: t("services_page.cards.reskilling.title"),
      desc: t("services_page.cards.reskilling.desc"),
      list: t("services_page.cards.reskilling.list", { returnObjects: true }) as string[],
      footer: t("services_page.cards.reskilling.footer"),
    },
    {
      number: t("services_page.cards.crypto.number"),
      title: t("services_page.cards.crypto.title"),
      desc: t("services_page.cards.crypto.desc"),
      list: t("services_page.cards.crypto.list", { returnObjects: true }) as string[],
      footer: t("services_page.cards.crypto.footer"),
    },
    {
      number: t("services_page.cards.outsourcing.number"),
      title: t("services_page.cards.outsourcing.title"),
      desc: t("services_page.cards.outsourcing.desc"),
      list: t("services_page.cards.outsourcing.list", { returnObjects: true }) as string[],
      footer: t("services_page.cards.outsourcing.footer"),
    },
    {
      number: t("services_page.cards.faxAI.number"),
      title: t("services_page.cards.faxAI.title"),
      desc: t("services_page.cards.faxAI.desc"),
      list: t("services_page.cards.faxAI.list", { returnObjects: true }) as string[],
      footer: t("services_page.cards.faxAI.footer"),
    },
    {
      number: t("services_page.cards.ragAI.number"),
      title: t("services_page.cards.ragAI.title"),
      desc: t("services_page.cards.ragAI.desc"),
      list: t("services_page.cards.ragAI.list", { returnObjects: true }) as string[],
      footer: t("services_page.cards.ragAI.footer"),
    },
    {
      number: t("services_page.cards.kintoneBot.number"),
      title: t("services_page.cards.kintoneBot.title"),
      desc: t("services_page.cards.kintoneBot.desc"),
      list: t("services_page.cards.kintoneBot.list", { returnObjects: true }) as string[],
      footer: t("services_page.cards.kintoneBot.footer"),
    },
  ];

  const outsourcingSteps: { icon: LucideIcon; title: string; description: string }[] = [
    { icon: ClipboardCheck, title: t("services_page.steps.step1_title"), description: t("services_page.steps.step1_desc") },
    { icon: UsersRound, title: t("services_page.steps.step2_title"), description: t("services_page.steps.step2_desc") },
    { icon: Workflow, title: t("services_page.steps.step3_title"), description: t("services_page.steps.step3_desc") },
    { icon: ShieldCheck, title: t("services_page.steps.step4_title"), description: t("services_page.steps.step4_desc") },
  ];

  const profile = (
    <article className="card">
      <div className="aspect-[6/5] overflow-hidden">
        <img loading="lazy" decoding="async" src={takakoImg} alt={t("gxSection.card.name")} className="h-full w-full object-cover object-[center_20%]" />
      </div>
      <div className="p-6 sm:p-8">
        <span className="inline-block rounded-full bg-[#e4f2ea] px-3 py-1 text-[13px] font-bold text-gx">{t("gxSection.card.company")}</span>
        <h4 className="mt-3 text-xl font-bold">{t("gxSection.card.name")}</h4>
        <p className="mt-1 text-[14px] font-medium text-gx">{t("gxSection.card.subtitle")}</p>
        <p className="mt-5 border-t border-line pt-5 text-[13px] font-bold text-muted">{t("gxSection.card.heading")}</p>
        <ul className="mt-2 space-y-2 text-[14px] leading-[1.8] text-body">
          <li>{t("gxSection.card.affiliation1")}</li>
          <li>{t("gxSection.card.affiliation2")}</li>
        </ul>
      </div>
    </article>
  );

  return (
    <section className="overflow-hidden bg-white">
      <PageHero title={<span dangerouslySetInnerHTML={rich(t("services_page.title"))} />} sub={t("services_page.subtitle")} />

      {/* Seven services as a ruled list */}
      <div className="wrap pb-20 pt-6 sm:pb-28">
        <div className="border-t border-navy">
          {services.map((card) => (
            <article key={card.number} className="grid gap-x-10 gap-y-5 border-b border-line py-10 sm:py-12 lg:grid-cols-[56px_6fr_5fr]">
              <span className="text-lg font-bold leading-[1.75] text-[#8a6613]">{card.number}</span>
              <div>
                <h3 className="t-sub">{card.title}</h3>
                <p className="t-lead mt-3">{card.desc}</p>
                <p className="mt-5 text-[13px] font-medium leading-[1.8] text-brand">{card.footer}</p>
              </div>
              <ul className="self-start rounded-[20px] bg-mist px-6 py-3 sm:px-8 sm:py-4">
                {card.list.map((item) => (
                  <li key={item} className="border-b border-line py-3 text-[15px] leading-[1.7] last:border-0">{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      {/* Outsourcing banner */}
      <div className="relative h-[300px] sm:h-[440px] lg:h-[540px]">
        <img loading="lazy" decoding="async" src={outsourcingBg} alt="Outsourcing" className="absolute inset-0 h-full w-full object-cover object-[center_30%]" />
        <div className="absolute bottom-0 left-0 rounded-tr-[28px] bg-navy/85 py-7 pl-5 pr-10 text-white backdrop-blur-md sm:rounded-tr-[36px] sm:py-10 sm:pl-8 sm:pr-16 lg:pl-[max(48px,calc((100vw-1312px)/2+48px))]">
          <h2 className="t-display">{t("services_page.outsourcing_banner")}</h2>
        </div>
      </div>

      {/* How it works */}
      <div className="bg-gradient-to-b from-sky to-[#f3f8fb] py-20 sm:py-28">
        <div className="wrap">
          <SectionHead
            title={<span dangerouslySetInnerHTML={rich(t("services_page.how_it_works"))} />}
            sub={t("services_page.how_it_works_sub")}
          />
          <ol className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 xl:grid-cols-4 xl:gap-7">
            {outsourcingSteps.map((step, i) => (
              <li key={step.title} className="card relative !overflow-visible p-7 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-sky text-navy">
                    <step.icon size={36} strokeWidth={1.5} />
                  </span>
                  <span className="text-[28px] font-bold text-gold">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h4 className="mt-6 text-lg font-bold leading-[1.5]">{step.title}</h4>
                <p className="mt-3 text-[15px] leading-[1.9] text-body">{step.description}</p>
                {i < outsourcingSteps.length - 1 && (
                  <span aria-hidden className="absolute -right-[26px] top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 place-items-center rounded-full bg-navy text-white xl:grid">
                    <ChevronRight size={15} strokeWidth={2.6} />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Green transformation */}
      <div className="relative h-[340px] bg-deep sm:h-[480px]">
        <img loading="lazy" decoding="async" src={gxBg} alt="Green Transformation" className="absolute inset-0 h-full w-full object-cover object-[center_72%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />
        <div className="wrap relative flex h-full flex-col justify-start pt-10 text-white sm:pt-14 lg:justify-center lg:pt-0">
          <h2 className="t-display max-w-2xl">{t("gxSection.panel1Title")}</h2>
          <p className="mt-5 max-w-xl text-base leading-[1.9] sm:text-lg">{t("gxSection.panel1Sub")}</p>
        </div>
      </div>

      <div className="wrap grid gap-12 py-20 sm:py-28 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <div>
          {[2, 3].map((n) => (
            <div key={n} className={n === 3 ? "mt-12 border-t border-line pt-12" : ""}>
              <h2 className="t-title">{t(`gxSection.panel${n}Title`)}</h2>
              <p className="t-lead mt-5">{t(`gxSection.panel${n}Sub`)}</p>
            </div>
          ))}
          <button onClick={() => onNavigate?.("gx-training")} className="btn btn-gx group mt-9">
            {t("gxSection.cta")}
            <ArrowUpRight size={18} strokeWidth={2.4} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
          <div className="mt-14 hidden max-w-[460px] lg:block">{profile}</div>
        </div>

        <div className="max-w-[560px] lg:max-w-none">
          <div className="mb-10 max-w-[460px] lg:hidden">{profile}</div>
          <button
            onClick={() => onNavigate?.("gx-brochure")}
            className="btn btn-gx group mb-5 w-full"
          >
            {isMobile ? "Tap to read" : "Click to read the full brochure"}
            <ArrowUpRight size={18} strokeWidth={2.4} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
          <div className="overflow-hidden rounded-[16px] border border-line shadow-[0_10px_34px_rgb(16_48_94/0.12)]">
            <img width={1240} height={1755} loading="lazy" decoding="async" src={reskillinggxImg} alt="GX Reskilling Support Course" className="block h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
