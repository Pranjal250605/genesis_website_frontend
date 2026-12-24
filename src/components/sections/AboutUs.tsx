import { useTranslation } from 'react-i18next';
import BackgroundImg from "@/components/images/web/about-hero.webp";
import { rich } from "@/components/ui/kit";

const AboutUs = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-white">
      <div
        className="relative flex min-h-[420px] flex-col justify-center overflow-hidden bg-deep sm:min-h-[560px]"
        style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - clamp(24px,5vw,80px)),0 100%)" }}
      >
        <img src={BackgroundImg} className="absolute inset-0 h-full w-full object-cover" alt="About Us" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-deep/80 via-deep/35 to-transparent" />
        <div className="wrap rise relative pb-14 pt-10 text-white">
          <p className="flex items-center gap-3 text-[14px] font-bold">
            <span className="h-2 w-2 shrink-0 rounded-full bg-gold" />
            {t("aboutus_page.hud_module")}
          </p>
          <h1 className="mt-4 text-[clamp(44px,7.4vw,96px)] font-bold leading-[1.15]">{t("aboutus_page.mask")}</h1>
          <p className="mt-4 text-[14px]">{t("aboutus_page.hud_version")}</p>
        </div>
      </div>

      <div className="wrap grid gap-10 pb-20 pt-14 sm:pb-28 sm:pt-20 lg:grid-cols-3 lg:gap-0">
        {[1, 2, 3].map((n) => (
          <div key={n} className="border-t border-navy pt-8 lg:border-l lg:border-t-0 lg:border-line lg:px-10 lg:pt-2 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0">
            <h2 className="t-sub" dangerouslySetInnerHTML={rich(t(`aboutus_page.pair${n}_title`))} />
            <p className="t-lead mt-5">{t(`aboutus_page.pair${n}_text`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutUs;
