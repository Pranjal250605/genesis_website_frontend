import { useTranslation } from 'react-i18next';
import CeoImg from "@/components/images/web/ceo.webp";

export default function CeoVision() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-mist py-20 sm:py-28 lg:py-36">
      {/* Round portrait running off the right edge */}
      <div className="absolute -right-[9vw] top-1/2 hidden h-[46vw] max-h-[760px] w-[46vw] max-w-[760px] -translate-y-1/2 overflow-hidden rounded-full lg:block">
        <img loading="lazy" decoding="async" src={CeoImg} alt={t('ceoSection.altCeo')} className="h-full w-full object-cover" />
      </div>
      <div className="wrap">
        <div className="lg:w-[52%]">
          <span className="t-label mb-2">{t('ceoSection.eyebrow')}</span>
          <h2 className="t-title" dangerouslySetInnerHTML={{ __html: t('ceoSection.title') }} />
          <div className="mt-8 aspect-square max-w-[320px] overflow-hidden rounded-full lg:hidden">
            <img loading="lazy" decoding="async" src={CeoImg} alt="" className="h-full w-full object-cover" />
          </div>
          <p className="mt-8 border-l-4 border-gold pl-6 text-[15px] leading-[2.1] text-body sm:pl-8 sm:text-base">
            <span className="mr-1 text-xl font-bold leading-none text-navy">&ldquo;</span>
            {t('ceoSection.quote')}
            <span className="ml-1 text-xl font-bold leading-none text-navy">&rdquo;</span>
          </p>
          <div className="mt-8 flex items-baseline gap-4">
            <p className="text-xl font-bold">{t('ceoSection.name')}</p>
            <p className="text-sm font-medium text-brand">{t('ceoSection.role')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
