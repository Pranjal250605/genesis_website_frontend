import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from "lucide-react";
import Logo from "@/components/images/web/logo.webp"

type FooterPage = "home" | "about-us" | "services" | "impact-innovation" | "careers" | "social-initiatives" | "join-us" | "updates" | "contact-us";

interface ContactProps {
  onNavigate?: (page: FooterPage) => void;
}

const columns: { key: string; links: { key: string; page: FooterPage }[] }[] = [
  { key: "company", links: [{ key: "whoAreWe", page: "about-us" }, { key: "governance", page: "about-us" }, { key: "theTeam", page: "about-us" }] },
  { key: "commitment", links: [{ key: "positionNotes", page: "social-initiatives" }, { key: "areasIntervention", page: "services" }, { key: "newsroom", page: "updates" }] },
  { key: "members", links: [{ key: "ourMembers", page: "about-us" }, { key: "associateMembers", page: "about-us" }, { key: "join", page: "join-us" }] },
];

const follow = [
  { key: "linkedin", href: "https://www.linkedin.com/company/genesis" },
  { key: "x", href: "https://x.com/genesis" },
  { key: "youtube", href: "https://youtube.com/@genesis" },
];

export default function Contact({ onNavigate }: ContactProps = {}) {
  const { t } = useTranslation();
  const link = "inline-flex min-h-11 items-center text-left text-sm text-body underline-offset-4 transition-colors hover:text-brand hover:underline sm:min-h-9";

  return (
    <div className="bg-white">
      {/* Call to action */}
      <div className="wrap py-20 sm:py-28">
        <button
          onClick={() => onNavigate?.("contact-us")}
          className="group block w-full rounded-[32px] bg-gradient-to-r from-navy via-brand to-[#4d9fc4] p-[3px] text-left sm:rounded-[44px]"
        >
          <span className="flex items-center justify-between gap-6 rounded-[29px] bg-white px-7 py-10 transition-colors duration-300 group-hover:bg-[#f3f8fb] sm:rounded-[41px] sm:px-14 sm:py-16">
            <span>
              <span className="t-label mb-2">{t('contactSection.eyebrow')}</span>
              <span className="t-title block text-ink" role="heading" aria-level={2}>{t('contactSection.cta')}</span>
            </span>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-navy text-white transition-colors duration-300 group-hover:bg-brand sm:h-20 sm:w-20">
              <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-8 sm:w-8" />
            </span>
          </span>
        </button>
      </div>

      {/* Sitemap footer */}
      <footer className="bg-[#e9eef3]">
        <div className="wrap pt-14 sm:pt-20">
          <div className="grid gap-12 lg:grid-cols-[4fr_8fr] lg:gap-16">
            <div>
              <img width={480} height={223} loading="lazy" decoding="async" src={Logo} alt="" className="-ml-3 h-24 w-auto" />
              <h4 className="mt-7 text-[15px] font-bold">{t('contactSection.contact.title')}</h4>
              <dl className="mt-3 space-y-4 text-sm leading-[1.8]">
                <div>
                  <dt className="text-[13px] text-muted">{t('contactSection.contact.phone')}</dt>
                  <dd className="text-ink">{t('contactSection.contact.phoneValue')}</dd>
                </div>
                <div>
                  <dt className="text-[13px] text-muted">{t('contactSection.contact.address')}</dt>
                  {/* The Japanese string stores its line break as the two characters "\n" */}
                  <dd className="whitespace-pre-line text-ink">{t('contactSection.contact.addressValue').replace(/\\n/g, "\n")}</dd>
                </div>
              </dl>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
              {columns.map((c) => (
                <div key={c.key}>
                  <h4 className="border-b border-[#b9c6d3] pb-3 text-[15px] font-bold">{t(`contactSection.${c.key}.title`)}</h4>
                  <ul className="mt-3">
                    {c.links.map((l) => (
                      <li key={l.key}><button onClick={() => onNavigate?.(l.page)} className={link}>{t(`contactSection.${c.key}.${l.key}`)}</button></li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <h4 className="border-b border-[#b9c6d3] pb-3 text-[15px] font-bold">{t('contactSection.followUs.title')}</h4>
                <ul className="mt-3">
                  {follow.map((f) => (
                    <li key={f.key}><a href={f.href} target="_blank" rel="noopener noreferrer" className={link}>{t(`contactSection.followUs.${f.key}`)}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-1 border-t border-[#c7d2dc] py-6 pr-16 min-[1440px]:pr-0 text-[13px] text-body">
            {["privacy", "legal", "cookies"].map((k) => (
              <a key={k} href="#" className="inline-flex min-h-11 items-center transition-colors hover:text-brand">{t(`contactSection.legal.${k}`)}</a>
            ))}
            <p className="py-2 lg:ml-auto">{t('contactSection.legal.copyright')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
