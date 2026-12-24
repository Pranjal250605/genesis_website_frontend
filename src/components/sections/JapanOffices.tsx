import { useTranslation } from 'react-i18next';
import HiroshimaImg from '@/components/images/web/hiroshima.webp';

const HAKATA_IMG =
  'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=900&q=85&auto=format&fit=crop';
const SAPPORO_IMG =
  'https://images.unsplash.com/photo-1542051841857-5f90071e7989?w=900&q=85&auto=format&fit=crop';

const offices = [
  { key: 'hiroshima', img: HiroshimaImg, number: '01', isHQ: true  },
  { key: 'hakata',    img: HAKATA_IMG,   number: '02', isHQ: false },
  { key: 'sapporo',   img: SAPPORO_IMG,  number: '03', isHQ: false },
];

export default function JapanOffices() {
  const { t } = useTranslation();

  return (
    <section className="slant overflow-hidden">
      <div className="wrap">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-12">
          <div>
            <span className="t-label mb-2">{t('japanOfficesSection.eyebrow')}</span>
            <h2 className="t-title whitespace-pre-line">{t('japanOfficesSection.title')}</h2>
          </div>
          <p className="t-lead">{t('japanOfficesSection.subtitle')}</p>
        </div>

        {/* Headquarters large at the left, the two satellite offices beside it */}
        <div className="mt-10 grid gap-5 sm:mt-14 lg:grid-cols-2 lg:grid-rows-2 lg:gap-7">
          {offices.map((office) => (
            <article
              key={office.key}
              className={`card group flex flex-col ${office.isHQ ? 'lg:row-span-2 lg:rounded-[36px]' : 'sm:flex-row'}`}
            >
              <div className={`relative shrink-0 overflow-hidden ${office.isHQ ? 'aspect-[16/10] lg:aspect-auto lg:flex-1' : 'aspect-[16/10] sm:aspect-auto sm:w-[42%]'}`}>
                <img
                  src={office.img}
                  alt={t(`japanOfficesSection.offices.${office.key}.city`)}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div className={`flex flex-1 flex-col ${office.isHQ ? 'p-6 sm:p-9 lg:flex-none' : 'p-6 sm:p-7'}`}>
                <div className="flex items-center gap-3">
                  <span className="text-[15px] font-bold text-gold">{office.number}</span>
                  <span className={`rounded-full px-3 py-1 text-[12px] font-bold ${office.isHQ ? 'bg-navy text-white' : 'bg-sky text-navy'}`}>
                    {office.isHQ ? t('japanOfficesSection.badges.hq') : t('japanOfficesSection.badges.satellite')}
                  </span>
                </div>
                <h3 className={`mt-3 font-bold leading-tight ${office.isHQ ? 'text-[32px]' : 'text-[26px]'}`}>
                  {t(`japanOfficesSection.offices.${office.key}.city`)}
                </h3>
                <p className="mt-1 text-[13px] text-muted">{t(`japanOfficesSection.offices.${office.key}.prefecture`)}</p>
                <p className="mt-4 text-[15px] leading-[1.9] text-body">{t(`japanOfficesSection.offices.${office.key}.description`)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
