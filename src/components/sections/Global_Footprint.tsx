import { useTranslation } from 'react-i18next';
import MapImg from "@/components/images/web/world-map.webp";
import JapanImg from "@/components/images/web/hiroshima.webp";
import IndiaImg from "@/components/images/New-Delhi-India-War-Memorial-arch-Sir.webp";
import DubaiImg from "@/components/images/web/dubai.webp";

const stamps = [
  { key: "hiroshima", img: JapanImg },
  { key: "delhi", img: IndiaImg },
  { key: "dubai", img: DubaiImg, badge: true },
];

export default function Global() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="wrap">
        <div className="grid items-center gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <div>
            <h2 className="t-title">{t('globalSection.title')}</h2>
            <p className="t-lead mt-5">{t('globalSection.subtitle')}</p>
            <p className="mt-6 flex items-start gap-3 border-t border-line pt-6 text-[15px] font-bold leading-[1.8] text-navy">
              <span className="mt-[9px] h-2 w-2 shrink-0 rounded-full bg-gold" />
              {t('globalSection.japanNote')}
            </p>
          </div>
          <img width={1800} height={1200} loading="lazy" decoding="async" src={MapImg} alt="Global Map" className="-my-[4%] h-auto w-full" />
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-3 lg:mt-4 lg:gap-7">
          {stamps.map((stamp) => (
            <article key={stamp.key} className="group relative aspect-[16/10] overflow-hidden rounded-[28px] sm:aspect-[4/5] lg:aspect-[4/3]">
              <img loading="lazy" decoding="async"
                src={stamp.img}
                alt={t(`globalSection.locations.${stamp.key}.name`)}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute bottom-0 left-0 rounded-tr-[24px] bg-white pb-4 pl-6 pr-8 pt-4">
                <h3 className="text-xl font-bold leading-tight">{t(`globalSection.locations.${stamp.key}.name`)}</h3>
                <div className="mt-1.5 flex items-center gap-3">
                  <span className="text-[13px] text-body">{t(`globalSection.locations.${stamp.key}.subtitle`)}</span>
                  {stamp.badge && (
                    <span className="rounded-full bg-sky px-3 py-0.5 text-[12px] font-bold text-navy">
                      {t(`globalSection.locations.${stamp.key}.badge`)}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
