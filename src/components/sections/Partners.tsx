import { useTranslation, Trans } from 'react-i18next';
import { SectionHead } from "@/components/ui/kit";
import Unnamed1 from "@/components/images/web/event-1.webp";
import Unnamed2 from "@/components/images/web/event-2.webp";
import Unnamed3 from "@/components/images/web/event-3.webp";
import Unnamed4 from "@/components/images/web/event-4.webp";
import Unnamed5 from "@/components/images/web/event-5.webp";
import Unnamed6 from "@/components/images/web/event-6.webp";
import Unnamed7 from "@/components/images/web/event-7.webp";
import Unnamed8 from "@/components/images/web/event-8.webp";
import Unnamed9 from "@/components/images/web/event-9.webp";

import StateHealth from "@/components/images/State-Health-Society-Bihar-Vacancy (1).jpg";
import Iskcon from "@/components/images/web/logo-iskcon.webp";
import TpcLogo from "@/components/images/tpcDcMO6EeUxpMd8ygs48Aem1pO1752661194034_200x200.png";
import Regvis from "@/components/images/web/logo-reagvis.webp";
import IitRopar from "@/components/images/web/logo-iit-ropar.webp";
import IitMandi from "@/components/images/web/logo-iit-mandi.webp";

const collaborations = [
    Unnamed1, Unnamed2, Unnamed3, Unnamed4, Unnamed5,
    Unnamed6, Unnamed7, Unnamed8, Unnamed9,
];

const partners = [
    StateHealth, Iskcon, TpcLogo, Regvis, IitRopar, IitMandi,
];

export default function Partners() {
    const { t } = useTranslation();

    return (
        <section className="overflow-hidden bg-white py-20 sm:py-28">
            <div className="wrap">
                <SectionHead
                    eyebrow={t('partnersSection.eyebrow')}
                    title={t('partnersSection.title')}
                    sub={<Trans i18nKey="partnersSection.subtitle" components={{ 1: <span className="accent font-bold" /> }} />}
                />
            </div>

            {/* ROW 1 — Collaborations */}
            <div className="mt-10 overflow-hidden sm:mt-14">
                <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                    {[...collaborations, ...collaborations].map((src, i) => (
                        <div key={i} className="group mr-4 h-40 w-60 shrink-0 overflow-hidden rounded-[24px] sm:mr-6 sm:h-60 sm:w-[380px]">
                            <img fetchPriority="low" decoding="async"
                                src={src}
                                alt={`${t('partnersSection.altCollaboration')} ${(i % collaborations.length) + 1}`}
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* ROW 2 — Partner logos */}
            <div className="mt-6 overflow-hidden border-y border-line sm:mt-10">
                <div className="flex w-max animate-marquee-reverse hover:[animation-play-state:paused]">
                    {[...partners, ...partners].map((src, i) => (
                        <div key={i} className="grid h-28 w-48 shrink-0 place-items-center border-r border-line px-7 sm:h-36 sm:w-64 sm:px-10">
                            <img fetchPriority="low" decoding="async"
                                src={src}
                                alt={`${t('partnersSection.altPartner')} ${(i % partners.length) + 1}`}
                                className="max-h-16 max-w-full object-contain sm:max-h-20"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
