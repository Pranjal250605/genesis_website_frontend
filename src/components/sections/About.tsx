import { useTranslation, Trans } from 'react-i18next';
import BackgroundImg from "@/components/images/web/about.webp";

const About = () => {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden py-20 sm:py-28 lg:py-36">
      {/* Large round photograph running off the left edge */}
      <div className="absolute -left-[13vw] top-1/2 hidden h-[52vw] max-h-[860px] w-[52vw] max-w-[860px] -translate-y-1/2 overflow-hidden rounded-full lg:block">
        <img loading="lazy" decoding="async" src={BackgroundImg} className="h-full w-full object-cover" alt="city" />
      </div>
      <div className="wrap">
        <div className="lg:ml-[44%]">
          <h2 className="mb-8 text-[clamp(44px,7vw,92px)] font-bold leading-none text-navy sm:mb-10">{t('aboutSection.mask')}</h2>
          <div className="mb-8 aspect-[16/10] overflow-hidden rounded-[28px] lg:hidden">
            <img loading="lazy" decoding="async" src={BackgroundImg} className="h-full w-full object-cover" alt="" />
          </div>
          <div className="border-t border-navy">
            {[1, 2, 3].map((n) => (
              <div key={n} className="border-b border-line py-8 sm:py-10">
                <h3 className="t-sub">
                  <Trans i18nKey={`aboutSection.pair${n}Title`} components={{ 1: <span className="accent" />, br: <br /> }} />
                </h3>
                <p className="t-lead mt-4">{t(`aboutSection.pair${n}Text`)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
