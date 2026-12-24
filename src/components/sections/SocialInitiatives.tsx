import { useTranslation } from "react-i18next";
import { Flower2, Sparkles, Sun, Users, HeartHandshake, Landmark, GraduationCap, Building2, BookOpen, ArrowUpRight } from "lucide-react";
import { PageHero, SectionHead, rich } from "@/components/ui/kit";
import indiaJapanBg from "@/components/images/web/india-japan.webp";

/* ─── Data ─── */

interface FocusCard {
  icon: React.ElementType;
  title: string;
  description: string;
}

/* focusAreas and missionPoints are now computed inside the component using t() */

interface Partner {
  icon: React.ElementType;
  name: string;
  country: string;
}

const cultureCenterPartners: Partner[] = [
  { icon: GraduationCap, name: "IIT Mandi", country: "India" },
  { icon: Building2, name: "ISKCON", country: "India" },
  { icon: BookOpen, name: "Bhaktivedanta University", country: "India" },
];

/* ─── Component ─── */

interface SocialInitiativesProps {
  onNavigate?: (page: "home" | "about-us" | "services" | "impact-innovation" | "careers" | "social-initiatives" | "join-us" | "updates") => void;
}

export default function SocialInitiatives({ onNavigate }: SocialInitiativesProps = {}) {
  const { t } = useTranslation();

  const focusAreas: FocusCard[] = [
    { icon: Flower2, title: t("social_page.focus_cards.yoga.title"), description: t("social_page.focus_cards.yoga.description") },
    { icon: Sparkles, title: t("social_page.focus_cards.mindfulness.title"), description: t("social_page.focus_cards.mindfulness.description") },
    { icon: Sun, title: t("social_page.focus_cards.balance.title"), description: t("social_page.focus_cards.balance.description") },
    { icon: Users, title: t("social_page.focus_cards.community.title"), description: t("social_page.focus_cards.community.description") },
  ];

  const missionPoints = t("social_page.mission_points", { returnObjects: true }) as string[];

  return (
    <div className="bg-white">
      <PageHero
        eyebrow={t("social_page.hero_eyebrow")}
        title={<span dangerouslySetInnerHTML={rich(t("social_page.hero_title"))} />}
        sub={t("social_page.hero_subtitle")}
      />

      {/* Focus areas */}
      <section className="wrap pb-20 pt-12 sm:pb-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHead
            eyebrow={t("social_page.focus_eyebrow")}
            title={<span dangerouslySetInnerHTML={rich(t("social_page.focus_title"))} />}
          />
          <p className="w-fit shrink-0 rounded-full bg-[#fbf1d9] px-6 py-2.5 text-[15px] font-bold text-[#7a5a10]">{t("social_page.free_badge")}</p>
        </div>
        <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((focus) => (
            <article key={focus.title} className="card p-7">
              <span className="grid h-20 w-20 place-items-center rounded-full bg-sky text-navy">
                <focus.icon size={34} strokeWidth={1.5} />
              </span>
              <h3 className="mt-6 text-lg font-bold leading-[1.5]">{focus.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.9] text-body">{focus.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="slant overflow-hidden">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <SectionHead
              eyebrow={t("social_page.mission_eyebrow")}
              title={<span dangerouslySetInnerHTML={rich(t("social_page.mission_title"))} />}
            />
            <ul className="mt-9 border-t border-navy">
              {missionPoints.map((point) => (
                <li key={point} className="flex items-start gap-4 border-b border-[#bfd0dc] py-5">
                  <HeartHandshake size={22} strokeWidth={1.7} className="mt-1 shrink-0 text-navy" />
                  <p className="text-base leading-[1.9]">{point}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[15px] font-bold text-navy">{t("social_page.zero_barriers")}</p>
          </div>

          <div className="relative mx-auto grid aspect-square w-full max-w-[400px] place-items-center rounded-full bg-white shadow-[0_10px_40px_rgb(16_48_94/0.1)]">
            <div aria-hidden className="absolute inset-5 rounded-full border border-line" />
            <div className="text-center">
              <div className="flex items-end justify-center font-bold leading-none text-navy">
                <span className="text-[120px] sm:text-[160px]">0</span>
                <span className="mb-3 ml-1 text-[48px] text-gold sm:text-[60px]">$</span>
              </div>
              <p className="mt-2 text-[15px] font-bold text-body">{t("social_page.no_barriers")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Indo-Japan culture center */}
      <section className="wrap py-20 sm:py-28">
        <div className="overflow-hidden rounded-[28px] sm:rounded-[44px]">
          <img loading="lazy" decoding="async" src={indiaJapanBg} alt="" className="block aspect-[4/3] w-full object-cover sm:aspect-[21/9]" />
        </div>
        <div className="mt-10 grid gap-12 sm:mt-14 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <span className="t-label mb-2 !flex items-center gap-2">
              <Landmark size={18} strokeWidth={1.8} />
              {t("social_page.featured_eyebrow")}
            </span>
            <h2 className="t-title" dangerouslySetInnerHTML={rich(t("social_page.featured_title"))} />
            <div className="mt-5 flex items-center gap-3 text-[28px] leading-none">
              <span>🇮🇳</span>
              <span aria-hidden className="h-px w-8 bg-navy" />
              <span>🇯🇵</span>
            </div>
            <p className="t-lead mt-6">{t("social_page.featured_desc1")}</p>
            <p className="t-lead mt-5">{t("social_page.featured_desc2")}</p>
          </div>
          <div>
            <h3 className="text-[15px] font-bold text-brand">{t("social_page.major_partners")}</h3>
            <ul className="mt-4 border-t border-navy">
              {cultureCenterPartners.map((partner) => (
                <li key={partner.name} className="flex items-center gap-5 border-b border-line py-5">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-sky text-navy">
                    <partner.icon size={24} strokeWidth={1.7} />
                  </span>
                  <div>
                    <h4 className="text-lg font-bold leading-snug">{partner.name}</h4>
                    <span className="text-[14px] text-body">{partner.country}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-navy text-white">
        <div className="wrap flex flex-col items-start justify-between gap-8 py-16 sm:py-20 lg:flex-row lg:items-center">
          <h2 className="t-title [&_.accent]:text-[#f0cf7a]" dangerouslySetInnerHTML={rich(t("social_page.cta_title"))} />
          <button onClick={() => onNavigate?.("join-us")} className="btn btn-line group shrink-0">
            {t("social_page.cta_button")}
            <ArrowUpRight size={18} strokeWidth={2.4} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </section>
    </div>
  );
}
