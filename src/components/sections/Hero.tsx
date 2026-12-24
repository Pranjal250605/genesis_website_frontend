import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import Vid from "@/components/images/web/hero.mp4";
import VidPoster from "@/components/images/web/hero-poster.webp";
import MobileHeroImg from "@/components/images/web/hero-mobile.webp";
import JapanMap from "@/components/images/istockphoto-537287287-612x612.jpg";
import EdifyLogo from "@/components/images/[TP]Edify_logo_white_JAPAN 1.png";
import { useIsMobile } from '@/lib/useIsMobile';

function Hero() {
  const { t } = useTranslation();
  const isMobile = useIsMobile();
  const [coords, setCoords] = useState({ lat: '22.00', lng: '30.00' });

  useEffect(() => {
    const interval = setInterval(() => {
      const newLat = (22 + Math.random() * 0.4).toFixed(2);
      const newLng = (30 + Math.random() * 0.6).toFixed(2);
      setCoords({ lat: newLat, lng: newLng });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex min-h-[calc(100svh-64px)] flex-col justify-end overflow-hidden bg-deep sm:min-h-[calc(100svh-88px)]">
      {isMobile ? (
        <img fetchPriority="high" src={MobileHeroImg} alt="" className="absolute inset-0 h-full w-full object-cover object-[60%_20%]" />
      ) : (
        <video autoPlay loop muted playsInline poster={VidPoster} className="absolute inset-0 h-full w-full object-cover">
          <source src={Vid} type="video/mp4" />
        </video>
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/25 to-transparent sm:bg-gradient-to-r sm:from-deep/75 sm:via-deep/25" />

      {/* Headline */}
      <div className="wrap rise relative flex flex-1 flex-col justify-end pb-10 pt-24 text-white sm:justify-center sm:pb-16">
        <h1
          className="text-[34px] font-bold leading-[1.3] sm:text-[54px] lg:text-[72px] lg:leading-[1.25]"
          dangerouslySetInnerHTML={{ __html: t('hero.title') }}
        />
        <p
          className="mt-5 text-lg font-medium leading-[1.7] sm:mt-7 sm:text-2xl"
          dangerouslySetInnerHTML={{ __html: t('hero.subtitle') }}
        />
      </div>

      {/* Caption box at the left edge, call to action at the right */}
      <div className="relative flex flex-col sm:flex-row sm:items-end sm:justify-between">
        <div className="order-2 bg-navy/75 px-5 py-6 text-white backdrop-blur-md sm:order-1 sm:rounded-tr-[28px] sm:py-7 sm:pl-8 sm:pr-14 lg:pl-[max(48px,calc((100vw-1312px)/2+48px))]">
          <div className="flex items-center gap-3">
            <h2 className="text-base font-bold sm:text-lg">{t('hero.group')}</h2>
            <img src={JapanMap} alt="Japan Location" className="h-4 w-auto object-contain sm:h-5" />
          </div>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <p className="text-[13px]">{t('hero.location')}</p>
            <p className="min-w-[238px] text-[13px] tabular-nums text-white/85">
              35°41'{coords.lat}"N 139°41'{coords.lng}"E
            </p>
          </div>
        </div>

        <div className="order-1 px-5 pb-8 sm:order-2 sm:pb-9 sm:pl-8 sm:pr-[max(104px,calc((100vw-1312px)/2+48px))]">
          <a
            href="https://edify.jp/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[60px] w-full items-center justify-center gap-4 whitespace-nowrap rounded-full bg-white px-8 text-base font-bold text-navy transition-colors duration-300 hover:bg-sky sm:w-fit sm:text-lg"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full bg-deep">
              <img src={EdifyLogo} alt="Edify Logo" className="h-5 w-auto object-contain" />
            </span>
            {t('hero.cta')}
            <ArrowUpRight size={18} strokeWidth={2.4} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
