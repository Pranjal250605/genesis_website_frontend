import { useTranslation } from "react-i18next"
import { FileText, ArrowUpRight } from "lucide-react"
import { BackLink } from "@/components/ui/kit"
import reskillinggxImg from "@/components/images/web/reskilling-gx.webp"

interface GxBrochurePageProps {
  onNavigate: (page: "gx-training" | "services") => void
}

export default function GxBrochurePage({ onNavigate }: GxBrochurePageProps) {
  const { t } = useTranslation()

  return (
    <div className="bg-mist">
      <div className="mx-auto w-full max-w-[1000px] px-5 pb-24 pt-8 sm:px-8 sm:pt-12">
        <div className="flex flex-wrap items-start justify-between gap-x-6">
          <BackLink onClick={() => onNavigate("gx-training")}>{t("gx_training_page.back")}</BackLink>
          <span className="flex min-h-11 items-center gap-2 text-[14px] text-body">
            <FileText size={16} strokeWidth={1.7} />
            {t("gx_training_page.badge")}
          </span>
        </div>

        <span className="t-label mb-2 !text-gx">{t("gx_training_page.eyebrow")}</span>
        <h1 className="t-title">{t("gx_training_page.badge")}</h1>

        <div className="mt-8 overflow-hidden rounded-[16px] bg-white shadow-[0_14px_50px_rgb(16_48_94/0.14)]">
          <img src={reskillinggxImg} alt="GX Reskilling Support Course — Full Brochure" className="block h-auto w-full" />
        </div>

        <div className="mt-9 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <p className="t-lead max-w-lg">{t("gx_training_page.subtitle")}</p>
          <button onClick={() => onNavigate("gx-training")} className="btn btn-gx group shrink-0">
            {t("gxSection.cta")}
            <ArrowUpRight size={18} strokeWidth={2.4} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
