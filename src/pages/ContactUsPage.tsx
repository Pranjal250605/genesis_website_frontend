import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Mail, Send, CheckCircle, AlertCircle } from "lucide-react"
import { BackLink, Orb, PageHero } from "@/components/ui/kit"
import { supabase } from "@/lib/supabase"

interface ContactUsPageProps {
  onNavigate: (page: "home" | "about-us" | "services" | "impact-innovation" | "careers" | "contact-us") => void
}

export default function ContactUsPage({ onNavigate }: ContactUsPageProps) {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")

    const { error } = await supabase.from("contact_submissions").insert({
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
    })

    if (error) {
      setStatus("error")
    } else {
      setStatus("success")
      setFormData({ name: "", email: "", subject: "", message: "" })
    }
  }

  return (
    <div className="bg-white">
      <PageHero
        back={<BackLink onClick={() => onNavigate("home")}>{t("contact_us_page.back")}</BackLink>}
        eyebrow={t("contact_us_page.eyebrow")}
        title={<>{t("contact_us_page.title_1")} <span className="accent">{t("contact_us_page.title_2")}</span></>}
        sub={t("contact_us_page.subtitle")}
      />

      <div className="wrap grid gap-12 pb-24 pt-12 sm:pb-32 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <a href="mailto:enquiry@edify.jp" className="group block border-t border-navy pt-7">
            <span className="flex items-center gap-2 text-[14px] text-body">
              <Mail size={18} strokeWidth={1.8} className="text-navy" />
              {t("contact_us_page.email_label")}
            </span>
            <span className="mt-2 flex items-center justify-between gap-4 text-[24px] font-bold text-navy transition-colors group-hover:text-brand sm:text-[32px]">
              enquiry@edify.jp
              <Orb out />
            </span>
            <span className="t-lead mt-3 block">{t("contact_us_page.email_desc")}</span>
          </a>
          <dl className="mt-9 border-t border-line">
            <div className="border-b border-line py-6">
              <dt className="text-[14px] text-body">{t("contact_us_page.hq_label")}</dt>
              <dd className="mt-1.5 text-base leading-[1.8]">{t("contact_us_page.hq_value")}</dd>
            </div>
            <div className="border-b border-line py-6">
              <dt className="text-[14px] text-body">{t("contact_us_page.response_label")}</dt>
              <dd className="mt-1.5 text-base leading-[1.8]">{t("contact_us_page.response_value")}</dd>
            </div>
          </dl>
        </div>

        <div>
          <h2 className="t-sub mb-6">
            {t("contact_us_page.form_title")}
          </h2>

          {status === "success" ? (
            <div className="rounded-[28px] bg-[#e4f2ea] p-10 text-center">
              <CheckCircle size={48} className="text-gx mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">{t("contact_us_page.form_success_title")}</h3>
              <p className="text-body text-[15px]">{t("contact_us_page.form_success_body")}</p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-6 min-h-11 text-sm font-bold text-navy underline underline-offset-4 hover:text-brand"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="rounded-[28px] bg-mist p-6 sm:p-10 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-name" className="field-label">
                      {t("contact_us_page.form_name")} <span className="text-[#b3261e]">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="field"
                      placeholder={t("contact_us_page.form_name_placeholder")}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="field-label">
                      {t("contact_us_page.form_email")} <span className="text-[#b3261e]">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="field"
                      placeholder={t("contact_us_page.form_email_placeholder")}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="field-label">
                    {t("contact_us_page.form_subject")} <span className="text-[#b3261e]">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="field"
                    placeholder={t("contact_us_page.form_subject_placeholder")}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="field-label">
                    {t("contact_us_page.form_message")} <span className="text-[#b3261e]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="field resize-none"
                    placeholder={t("contact_us_page.form_message_placeholder")}
                  />
                </div>
              </div>

              {status === "error" && (
                <div className="flex items-center gap-3 rounded-xl border border-[#e2a9a5] bg-[#fdf1f0] px-5 py-3">
                  <AlertCircle size={18} className="text-[#b3261e] shrink-0" />
                  <p className="text-[#8f1f18] text-sm">{t("contact_us_page.form_error")}</p>
                </div>
              )}

              <button type="submit" disabled={status === "loading"} className="btn group w-full !min-h-[60px] !text-base">
                <span>{status === "loading" ? t("contact_us_page.form_submitting") : t("contact_us_page.form_submit")}</span>
                <Send size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
