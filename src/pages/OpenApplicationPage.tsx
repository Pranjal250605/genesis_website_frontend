import { useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Upload, Send, FileText, X, CheckCircle, AlertCircle } from "lucide-react"
import { BackLink, PageHero, rich } from "@/components/ui/kit"
import { supabase } from "@/lib/supabase"

interface OpenApplicationPageProps {
  onNavigate: (page: "home" | "about-us" | "services" | "impact-innovation" | "careers" | "social-initiatives" | "join-us" | "updates") => void
}

export default function OpenApplicationPage({ onNavigate }: OpenApplicationPageProps) {
  const { t } = useTranslation()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [cvFile, setCvFile] = useState<File | null>(null)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedIn: "",
    portfolio: "",
    yearsOfExperience: "",
    expertise: "",
    motivation: "",
    availability: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitStatus("loading")
    setErrorMessage("")

    let cvPath: string | undefined

    // Step 1: Upload CV to private bucket if provided
    if (cvFile) {
      const fileExt = cvFile.name.split(".").pop()
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`

      const { error: uploadError } = await supabase.storage
        .from("cv-uploads")
        .upload(fileName, cvFile, {
          contentType: cvFile.type,
        })

      if (uploadError) {
        setSubmitStatus("error")
        setErrorMessage(t("open_application_page.error_upload"))
        return
      }

      cvPath = fileName
    }

    // Step 2: Insert application row
    const { error } = await supabase.from("open_applications").insert({
      full_name: formData.fullName,
      email: formData.email,
      expertise: formData.expertise,
      cv_url: cvPath || null,
    })

    if (error) {
      setSubmitStatus("error")
      setErrorMessage(t("open_application_page.error_submit"))
    } else {
      setSubmitStatus("success")
      setFormData({
        fullName: "", email: "", phone: "", location: "",
        linkedIn: "", portfolio: "", yearsOfExperience: "",
        expertise: "", motivation: "", availability: "",
      })
      setCvFile(null)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="bg-white">
      <PageHero
        back={<BackLink onClick={() => onNavigate("join-us")}>{t("open_application_page.back")}</BackLink>}
        eyebrow={t("open_application_page.eyebrow")}
        title={<span dangerouslySetInnerHTML={rich(t("open_application_page.title"))} />}
        sub={t("open_application_page.subtitle")}
      />

      <div className="mx-auto w-full max-w-[960px] px-5 pb-24 pt-12 sm:px-8 sm:pb-32">
        {/* Success State */}
        {submitStatus === "success" ? (
          <div
            className="rounded-[28px] bg-[#e4f2ea] p-10 text-center"
          >
            <CheckCircle size={48} className="text-gx mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">{t("open_application_page.success_title")}</h3>
            <p className="text-body text-[15px]">{t("open_application_page.success_body")}</p>
            <button
              onClick={() => setSubmitStatus("idle")}
              className="mt-6 min-h-11 text-sm font-bold text-navy underline underline-offset-4 hover:text-brand"
            >
              Submit another application
            </button>
          </div>
        ) : (
          /* Form */
          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >
            {/* Personal Information */}
            <div className="rounded-[28px] bg-mist p-6 sm:p-10">
              <h3 className="mb-6 text-xl font-bold">{t("open_application_page.personal_info")}</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="application-fullName" className="field-label">{t("open_application_page.full_name")} <span className="text-[#b3261e]">*</span></label>
                  <input
                    type="text"
                    id="application-fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="field"
                    placeholder={t("open_application_page.full_name_placeholder")}
                  />
                </div>

                <div>
                  <label htmlFor="application-email" className="field-label">{t("open_application_page.email")} <span className="text-[#b3261e]">*</span></label>
                  <input
                    type="email"
                    id="application-email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="field"
                    placeholder={t("open_application_page.email_placeholder")}
                  />
                </div>

                <div>
                  <label htmlFor="application-phone" className="field-label">{t("open_application_page.phone")}</label>
                  <input
                    type="tel"
                    id="application-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="field"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label htmlFor="application-location" className="field-label">{t("open_application_page.location")} <span className="text-[#b3261e]">*</span></label>
                  <input
                    type="text"
                    id="application-location"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleChange}
                    className="field"
                    placeholder={t("open_application_page.location_placeholder")}
                  />
                </div>
              </div>
            </div>

            {/* Professional Information */}
            <div className="rounded-[28px] bg-mist p-6 sm:p-10">
              <h3 className="mb-6 text-xl font-bold">{t("open_application_page.professional_bg")}</h3>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="application-linkedIn" className="field-label">{t("open_application_page.linkedin")}</label>
                    <input
                      type="url"
                      id="application-linkedIn"
                      name="linkedIn"
                      value={formData.linkedIn}
                      onChange={handleChange}
                      className="field"
                      placeholder="linkedin.com/in/yourprofile"
                    />
                  </div>

                  <div>
                    <label htmlFor="application-portfolio" className="field-label">{t("open_application_page.portfolio")}</label>
                    <input
                      type="url"
                      id="application-portfolio"
                      name="portfolio"
                      value={formData.portfolio}
                      onChange={handleChange}
                      className="field"
                      placeholder="yourportfolio.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="application-yearsOfExperience" className="field-label">{t("open_application_page.experience")} <span className="text-[#b3261e]">*</span></label>
                    <select
                      id="application-yearsOfExperience"
                      name="yearsOfExperience"
                      required
                      value={formData.yearsOfExperience}
                      onChange={handleChange}
                      className="field"
                    >
                      <option value="">{t("open_application_page.select_experience")}</option>
                      <option value="0-1">{t("open_application_page.exp_0_1")}</option>
                      <option value="1-3">{t("open_application_page.exp_1_3")}</option>
                      <option value="3-5">{t("open_application_page.exp_3_5")}</option>
                      <option value="5-10">{t("open_application_page.exp_5_10")}</option>
                      <option value="10+">{t("open_application_page.exp_10_plus")}</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="application-availability" className="field-label">{t("open_application_page.availability")}</label>
                    <select
                      id="application-availability"
                      name="availability"
                      value={formData.availability}
                      onChange={handleChange}
                      className="field"
                    >
                      <option value="">{t("open_application_page.avail_select")}</option>
                      <option value="immediate">{t("open_application_page.avail_immediate")}</option>
                      <option value="2-weeks">{t("open_application_page.avail_2_weeks")}</option>
                      <option value="1-month">{t("open_application_page.avail_1_month")}</option>
                      <option value="flexible">{t("open_application_page.avail_flexible")}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="application-expertise" className="field-label">{t("open_application_page.expertise")} <span className="text-[#b3261e]">*</span></label>
                  <input
                    type="text"
                    id="application-expertise"
                    name="expertise"
                    required
                    value={formData.expertise}
                    onChange={handleChange}
                    className="field"
                    placeholder={t("open_application_page.expertise_placeholder")}
                  />
                </div>

                <div>
                  <label htmlFor="application-motivation" className="field-label">{t("open_application_page.why_genesis")} <span className="text-[#b3261e]">*</span></label>
                  <textarea
                    id="application-motivation"
                    name="motivation"
                    required
                    rows={6}
                    value={formData.motivation}
                    onChange={handleChange}
                    className="field resize-none"
                    placeholder={t("open_application_page.why_genesis_placeholder")}
                  />
                </div>
              </div>
            </div>

            {/* Resume / CV Upload */}
            <div className="rounded-[28px] bg-mist p-6 sm:p-10">
              <h3 className="mb-6 text-xl font-bold">{t("open_application_page.resume_title")}</h3>

              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                className="hidden"
              />

              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  fileInputRef.current?.click()
                }}
                className={`w-full px-6 py-8 rounded-2xl border border-dashed ${
                  cvFile ? "border-navy bg-white" : "border-[#93a5b7] bg-white"
                } text-center transition-all duration-300 hover:border-navy hover:bg-[#f7fafc] group cursor-pointer`}
              >
                {cvFile ? (
                  <div className="flex items-center justify-center gap-3">
                    <FileText size={20} className="text-navy" />
                    <span className="text-ink text-[15px]">{cvFile.name}</span>
                    <span
                      onClick={(e) => {
                        e.stopPropagation()
                        setCvFile(null)
                        if (fileInputRef.current) fileInputRef.current.value = ""
                      }}
                      className="ml-2 p-1 rounded-full hover:bg-sky transition-colors"
                    >
                      <X size={14} className="text-body hover:text-ink" />
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <Upload
                      size={28}
                      className="text-navy"
                    />
                    <span className="text-ink text-[15px] font-bold">
                      {t("open_application_page.resume_upload")}
                    </span>
                    <span className="text-muted text-[13px]">
                      {t("open_application_page.resume_formats")}
                    </span>
                  </div>
                )}
              </button>
            </div>

            {/* Error feedback */}
            {submitStatus === "error" && (
              <div className="flex items-center gap-3 rounded-xl border border-[#e2a9a5] bg-[#fdf1f0] px-5 py-3">
                <AlertCircle size={18} className="text-[#b3261e] shrink-0" />
                <p className="text-[#8f1f18] text-sm">{errorMessage}</p>
              </div>
            )}

            {/* Submit Button */}
            <button type="submit" disabled={submitStatus === "loading"} className="btn group w-full !min-h-[60px] !text-base">
              <span>{submitStatus === "loading" ? t("open_application_page.submitting") : t("open_application_page.submit")}</span>
              <Send size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <p className="text-center text-[13px] text-muted">
              {t("open_application_page.disclaimer")}
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
