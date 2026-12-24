import { useTranslation } from "react-i18next"
import { Leaf, Clock, Users, TrendingUp, ArrowUpRight } from "lucide-react"
import { BackLink, SectionHead, rich } from "@/components/ui/kit"
import reskillingGxImg from "@/components/images/web/reskilling-gx.webp"
import takakoImg from "@/components/images/web/takako.webp"

type NavigablePage = "home" | "services" | "contact-us" | "gx-brochure"

interface GxTrainingPageProps {
  onNavigate: (page: NavigablePage) => void
}

const richText = (raw: string) => rich(raw, "accent-gx")

const subsidy_icons = [Leaf, Clock, TrendingUp, Users]

export default function GxTrainingPage({ onNavigate }: GxTrainingPageProps) {
  const { t } = useTranslation()

  const modules = t("gx_training_page.modules", { returnObjects: true }) as Array<{
    num: string
    title: string
    desc: string
  }>

  const subsidies = t("gx_training_page.subsidies", { returnObjects: true }) as Array<{
    title: string
    desc: string
  }>

  const outcomes = t("gx_training_page.outcomes", { returnObjects: true }) as string[]

  const stats = [
    { val: t("gx_training_page.stat_hours"), label: t("gx_training_page.stat_hours_label") },
    { val: t("gx_training_page.stat_cost"), label: t("gx_training_page.stat_cost_label") },
    { val: t("gx_training_page.stat_subsidy"), label: t("gx_training_page.stat_subsidy_label") },
  ]
  const gxLabel = "[&_.t-label]:text-gx"

  return (
    <div className={`overflow-hidden bg-white ${gxLabel}`}>

      {/* Hero: programme at the left, its real brochure at the right */}
      <header
        className="relative bg-gradient-to-r from-[#e2f1e8] to-[#f1f8f4]"
        style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - clamp(24px,4.5vw,72px)),0 100%)" }}
      >
        <div aria-hidden className="absolute -right-[12vw] -top-[14vw] h-[56vw] w-[56vw] rounded-full bg-white/60" />
        <div className="wrap rise relative grid items-center gap-12 pb-24 pt-10 sm:pb-36 sm:pt-16 lg:grid-cols-[7fr_4fr] lg:gap-20">
          <div>
            <BackLink onClick={() => onNavigate("services")}>{t("gx_training_page.back")}</BackLink>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-gx px-4 py-1.5 text-[13px] font-bold text-white">
                <Leaf size={14} strokeWidth={2.2} />
                {t("gx_training_page.badge")}
              </span>
              <span className="inline-flex items-center rounded-full bg-[#fbf1d9] px-4 py-1.5 text-[13px] font-bold text-[#7a5a10]">
                {t("gx_training_page.subsidy_badge")}
              </span>
            </div>
            <h1 className="t-display mt-5" dangerouslySetInnerHTML={richText(t("gx_training_page.title"))} />
            <p className="t-lead mt-6 max-w-2xl">{t("gx_training_page.subtitle")}</p>
            <dl className="mt-9 grid max-w-xl grid-cols-3 divide-x divide-line rounded-[20px] bg-white py-5 shadow-[0_10px_34px_rgb(16_48_94/0.08)]">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse px-3 text-center sm:px-6">
                  <dt className="mt-1 text-[12px] leading-snug text-body sm:text-[13px]">{stat.label}</dt>
                  <dd className="text-[24px] font-bold leading-tight text-gx sm:text-[34px]">{stat.val}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img src={reskillingGxImg} alt="" className="mx-auto w-full max-w-[380px] rounded-[14px] shadow-[0_18px_50px_rgb(16_48_94/0.2)]" />
        </div>
      </header>

      {/* Overview */}
      <section className="wrap grid items-center gap-12 pb-20 pt-14 sm:pb-28 lg:grid-cols-[7fr_5fr] lg:gap-20">
        <SectionHead
          eyebrow={t("gx_training_page.overview_eyebrow")}
          title={<span dangerouslySetInnerHTML={richText(t("gx_training_page.overview_title"))} />}
          sub={t("gx_training_page.overview_body")}
        />
        <article className="card max-w-[460px] lg:max-w-none">
          <div className="aspect-[6/5] overflow-hidden">
            <img loading="lazy" decoding="async" src={takakoImg} alt={t("gxSection.card.name")} className="h-full w-full object-cover object-[center_20%]" />
          </div>
          <div className="p-6 sm:p-8">
            <span className="inline-block rounded-full bg-[#e4f2ea] px-3 py-1 text-[13px] font-bold text-gx">{t("gxSection.card.company")}</span>
            <h4 className="mt-3 text-xl font-bold">{t("gxSection.card.name")}</h4>
            <p className="mt-1 text-[14px] font-medium text-gx">{t("gxSection.card.subtitle")}</p>
            <p className="mt-5 border-t border-line pt-5 text-[13px] font-bold text-muted">{t("gxSection.card.heading")}</p>
            <ul className="mt-2 space-y-2 text-[14px] leading-[1.8] text-body">
              {[t("gxSection.card.affiliation1"), t("gxSection.card.affiliation2")].map((aff) => <li key={aff}>{aff}</li>)}
            </ul>
          </div>
        </article>
      </section>

      {/* Curriculum */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="wrap">
          <SectionHead
            eyebrow={t("gx_training_page.curriculum_eyebrow")}
            title={<span dangerouslySetInnerHTML={richText(t("gx_training_page.curriculum_title"))} />}
            sub={t("gx_training_page.curriculum_subtitle")}
          />
          <ol className="mt-10 grid gap-x-14 border-t border-gx sm:mt-14 lg:grid-cols-2">
            {modules.map((mod) => (
              <li key={mod.num} className="flex items-start gap-6 border-b border-line py-7">
                <span className="w-10 shrink-0 text-[24px] font-bold leading-[1.3] tabular-nums text-gx">{mod.num}</span>
                <div>
                  <h3 className="text-[17px] font-bold leading-[1.55]">{mod.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.9] text-body">{mod.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Subsidy */}
      <section className="wrap py-20 sm:py-28">
        <SectionHead
          eyebrow={t("gx_training_page.subsidy_eyebrow")}
          title={<span dangerouslySetInnerHTML={richText(t("gx_training_page.subsidy_title"))} />}
        />
        <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:gap-7">
          {subsidies.map((sub, i) => {
            const Icon = subsidy_icons[i]
            return (
              <article key={sub.title} className="card flex flex-col gap-5 p-7 sm:flex-row sm:gap-7 sm:p-9">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-[#e4f2ea] text-gx">
                  <Icon size={28} strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="text-xl font-bold leading-[1.45]">{sub.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.9] text-body">{sub.desc}</p>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* Outcomes */}
      <section className="wrap grid gap-10 pb-20 sm:pb-28 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <SectionHead
          eyebrow={t("gx_training_page.outcomes_eyebrow")}
          title={<span dangerouslySetInnerHTML={richText(t("gx_training_page.outcomes_title"))} />}
          sub={t("gx_training_page.curriculum_subtitle")}
        />
        <ol className="border-t border-gx">
          {outcomes.map((outcome, i) => (
            <li key={outcome} className="flex items-start gap-6 border-b border-line py-5">
              <span className="shrink-0 font-bold leading-[1.9] tabular-nums text-gx">{String(i + 1).padStart(2, "0")}</span>
              <p className="text-base leading-[1.9]">{outcome}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Call to action */}
      <section className="bg-gx text-white">
        <div className="wrap flex flex-col items-start justify-between gap-9 py-16 sm:py-20 lg:flex-row lg:items-center">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[13px] font-bold text-gx">
              <Leaf size={14} strokeWidth={2.2} />
              {t("gx_training_page.badge")}
            </span>
            <h2 className="t-title">{t("gxSection.panel3Title")}</h2>
            <p className="mt-4 max-w-2xl text-base leading-[1.9]">{t("gxSection.panel3Sub")}</p>
          </div>
          <button onClick={() => onNavigate("contact-us")} className="btn group shrink-0 !bg-white !text-gx hover:!bg-[#e2f1e8]">
            {t("contactSection.contact.ctaButton")}
            <ArrowUpRight size={18} strokeWidth={2.4} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </section>
    </div>
  )
}
