import { useTranslation, Trans } from 'react-i18next';
import { Target, BarChart3, ShieldCheck, Clock, Radar } from 'lucide-react';
import { SectionHead } from "@/components/ui/kit";
import Core_img from "@/components/images/web/core-bg.webp";
import GreenTransImg from "@/components/images/Image (AI Analytics).png";
import OutsourcingImg from "@/components/images/Image (Business Solutions).png";
import CryptoImg from "@/components/images/Image (Cybersecurity).png";
import ReskillingImg from "@/components/images/reskilling.png";
import DroneImg from "@/components/images/web/core-drone.webp";

const capabilities = [
  { key: 'greenTransformation', thumb: GreenTransImg, icon: Target, clients: "220+", projects: "580+" },
  { key: 'outsourcing', thumb: OutsourcingImg, icon: BarChart3, clients: "150+", projects: "340+" },
  { key: 'crypto', thumb: CryptoImg, icon: ShieldCheck, clients: "180+", projects: "420+" },
  { key: 'reskilling', thumb: ReskillingImg, icon: Clock, clients: "190+", projects: "500+" },
  { key: 'drone', thumb: DroneImg, icon: Radar, clients: "90+", projects: "210+" },
];

export default function Core() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-mist py-20 sm:py-28">
      {/* Wide pale arc behind the cards */}
      <div aria-hidden className="absolute left-1/2 top-[300px] h-[150vw] w-[150vw] -translate-x-1/2 rounded-full bg-sky sm:top-[260px]" />

      <div className="wrap relative">
        <SectionHead
          center
          eyebrow={t('coreSection.eyebrow')}
          title={t('coreSection.title')}
          sub={<Trans i18nKey="coreSection.subtitle" components={{ 1: <span className="accent font-bold" /> }} />}
        />

        {/* Two large cards, then three */}
        <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-6 lg:gap-7">
          {capabilities.map((item, i) => (
            <article
              key={item.key}
              className={`card group flex flex-col sm:rounded-[36px] ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "sm:col-span-2" : ""}`}
            >
              <div className={`relative overflow-hidden bg-deep ${i < 2 ? "h-48 sm:h-60" : "h-48 sm:h-52"}`}>
                <img loading="lazy" decoding="async" src={Core_img} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-luminosity" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-navy/85 to-deep/70" />
                <img loading="lazy" decoding="async"
                  src={item.thumb}
                  alt={t(`coreSection.capabilities.${item.key}.title`)}
                  className="relative h-full w-full object-contain p-3 brightness-125 transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sky text-navy">
                    <item.icon size={20} strokeWidth={2} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-snug sm:text-xl">{t(`coreSection.capabilities.${item.key}.title`)}</h3>
                    <span className="mt-1 block text-[13px] font-medium text-brand">{t(`coreSection.capabilities.${item.key}.tag`)}</span>
                  </div>
                </div>
                <p className="mb-7 mt-5 text-[15px] leading-[1.9] text-body">{t(`coreSection.capabilities.${item.key}.desc`)}</p>
                <dl className="mt-auto flex gap-10 border-t border-line pt-5">
                  <div className="flex flex-col-reverse">
                    <dt className="text-[13px] text-muted">{t('coreSection.stats.clients')}</dt>
                    <dd className="text-[26px] font-bold leading-tight text-navy">{item.clients}</dd>
                  </div>
                  <div className="flex flex-col-reverse">
                    <dt className="text-[13px] text-muted">{t('coreSection.stats.projects')}</dt>
                    <dd className="text-[26px] font-bold leading-tight text-navy">{item.projects}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
