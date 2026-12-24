import { useTranslation, Trans } from "react-i18next";
import { MapPin, Briefcase, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/kit";

interface Role {
  key: string;
  tags: string[];
}

function RoleCard({ role }: { role: Role }) {
  const { t } = useTranslation();
  const k = `joinUsSection.roles.${role.key}`;
  return (
    <article className="card flex flex-col p-7 sm:rounded-[36px] sm:p-10">
      <div className="flex items-center justify-between gap-4">
        <span className="text-[14px] font-bold text-[#8a6613]">{t(`${k}.id`)}</span>
        <span className={`rounded-full px-4 py-1 text-[13px] font-bold ${t(`${k}.type`) === "Internship" ? "bg-[#e6ebf0] text-ink" : "bg-sky text-navy"}`}>
          {t(`${k}.type`)}
        </span>
      </div>
      <h3 className="t-sub mt-4">{t(`${k}.title`)}</h3>
      <p className="mt-2 flex items-center gap-2 text-[14px] font-medium text-brand">
        <Briefcase size={15} strokeWidth={1.8} />
        {t(`${k}.team`)}
      </p>
      <p className="mb-6 mt-5 text-[15px] leading-[1.95] text-body">{t(`${k}.description`)}</p>
      <ul className="mt-auto flex flex-wrap gap-2">
        {role.tags.map((tag) => (
          <li key={tag} className="rounded-full border border-line bg-white px-3.5 py-1 text-[13px] text-body">{tag}</li>
        ))}
      </ul>
      <p className="mt-6 flex items-center gap-2 border-t border-line pt-5 text-[14px] text-body">
        <MapPin size={15} strokeWidth={1.8} className="text-navy" />
        {t(`${k}.location`)}
      </p>
    </article>
  );
}

/* ─── Page Component ─── */

interface JoinUsProps {
  onNavigate?: (page: "home" | "about-us" | "services" | "impact-innovation" | "careers" | "social-initiatives" | "join-us" | "updates" | "open-application") => void;
}

export default function JoinUs({ onNavigate }: JoinUsProps = {}) {
  const { t } = useTranslation();

  const roles: Role[] = [
    { key: "genR01", tags: t('joinUsSection.roles.genR01.tags', { returnObjects: true }) as string[] },
    { key: "genR02", tags: t('joinUsSection.roles.genR02.tags', { returnObjects: true }) as string[] },
    { key: "genR03", tags: t('joinUsSection.roles.genR03.tags', { returnObjects: true }) as string[] },
    { key: "genR04", tags: t('joinUsSection.roles.genR04.tags', { returnObjects: true }) as string[] },
  ];

  return (
    <section className="bg-white">
      <PageHero
        eyebrow={t('joinUsSection.eyebrow')}
        title={<Trans i18nKey="joinUsSection.title" components={{ 1: <span className="accent" /> }} />}
        sub={t('joinUsSection.subtitle')}
      />

      <div className="wrap pb-24 pt-12 sm:pb-32">
        <div className="grid gap-5 md:grid-cols-2 lg:gap-7">
          {roles.map((role) => <RoleCard key={role.key} role={role} />)}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-navy pt-10 sm:mt-20 sm:flex-row sm:items-center">
          <p className="t-lead">{t('joinUsSection.bottomCta.text')}</p>
          <button onClick={() => onNavigate?.("careers")} className="btn group shrink-0">
            {t('joinUsSection.bottomCta.button')}
            <ArrowUpRight size={18} strokeWidth={2.4} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
