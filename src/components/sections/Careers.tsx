import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Upload,
  CheckCircle2,
  User,
  Mail,
  Briefcase,
  FileText,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";
import { PageHero } from "@/components/ui/kit";
import { supabase } from "@/lib/supabase";

/* ───────────────────── Types ───────────────────── */

interface FormData {
  fullName: string;
  email: string;
  areaOfInterest: string;
  cv: File | null;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  areaOfInterest?: string;
  cv?: string;
}

/* ───────────────────── Component ───────────────────── */

interface CareersProps {
  onNavigate?: (page: "home" | "about-us" | "services" | "impact-innovation" | "careers" | "social-initiatives" | "join-us" | "updates") => void;
}

export default function Careers(_props: CareersProps = {}) {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    areaOfInterest: "",
    cv: null,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  /* ── Validation ── */
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = t("careers_page.errors.full_name_required");
    }

    if (!formData.email.trim()) {
      newErrors.email = t("careers_page.errors.email_required");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t("careers_page.errors.email_invalid");
    }

    if (!formData.areaOfInterest.trim()) {
      newErrors.areaOfInterest = t("careers_page.errors.area_required");
    }

    if (!formData.cv) {
      newErrors.cv = t("careers_page.errors.cv_required");
    } else {
      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!allowedTypes.includes(formData.cv.type)) {
        newErrors.cv = t("careers_page.errors.cv_format");
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /* ── Submit ── */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError("");

    // Step 1: Upload CV to private bucket
    let cvPath: string | undefined;
    if (formData.cv) {
      const fileExt = formData.cv.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("cv-uploads")
        .upload(fileName, formData.cv, {
          contentType: formData.cv.type,
        });

      if (uploadError) {
        setIsSubmitting(false);
        setSubmitError(t("open_application_page.error_upload"));
        return;
      }

      cvPath = fileName;
    }

    // Step 2: Insert into open_applications table
    const { error } = await supabase.from("open_applications").insert({
      full_name: formData.fullName,
      email: formData.email,
      expertise: formData.areaOfInterest,
      cv_url: cvPath || null,
    });

    setIsSubmitting(false);

    if (error) {
      setSubmitError(t("open_application_page.error_submit"));
    } else {
      setSubmitted(true);
      setFormData({ fullName: "", email: "", areaOfInterest: "", cv: null });
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  /* ── File change ── */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({ ...prev, cv: file }));
    if (errors.cv) setErrors((prev) => ({ ...prev, cv: undefined }));
  };

  return (
    <div className="relative bg-white">
      {/* Hidden file input — placed at root level to avoid overflow/z-index issues */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={handleFileChange}
        className="hidden"
        id="cv-upload-input"
      />

      <PageHero
        eyebrow={t("careers_page.hero_eyebrow")}
        title={
          <span
            className="[&_span]:text-brand"
            dangerouslySetInnerHTML={{
              __html: t("careers_page.hero_title", { interpolation: { escapeValue: false } }),
            }}
          />
        }
        sub={t("careers_page.hero_subtitle")}
      />

      <section className="mx-auto w-full max-w-[820px] px-5 pb-24 pt-12 sm:px-8 sm:pb-32">
          <AnimatePresence mode="wait">
            {submitted ? (
              /* ── Success Message ── */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[28px] bg-mist sm:rounded-[36px]"
              >

                <div className="py-20 px-8 lg:px-14 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-20 h-20 rounded-full bg-white flex items-center justify-center mx-auto mb-8"
                  >
                    <CheckCircle2 size={36} className="text-navy" />
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="text-[18px] lg:text-[20px] text-ink leading-relaxed max-w-lg mx-auto"
                  >
                    {t("careers_page.confirmation_message")}
                  </motion.p>
                </div>
              </motion.div>
            ) : (
              /* ── Form ── */
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-[28px] bg-mist sm:rounded-[36px]"
              >

                <form onSubmit={handleSubmit} className="p-6 sm:p-12">
                  <div className="space-y-8">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="careers-fullName" className="field-label">
                        <User size={14} className="text-navy" />
                        {t("careers_page.form.full_name")}
                        <span className="text-[#b3261e]">*</span>
                      </label>
                      <input
                        id="careers-fullName"
                        aria-invalid={!!errors.fullName}
                        aria-describedby={errors.fullName ? "careers-fullName-error" : undefined}
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, fullName: e.target.value }));
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder={t("careers_page.form.full_name_placeholder")}
                        className={`field ${errors.fullName ? "!border-[#b3261e]" : ""}`}
                      />
                      {errors.fullName && (
                        <motion.p
                          id="careers-fullName-error"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-[#b3261e] text-[13px] mt-2"
                        >
                          {errors.fullName}
                        </motion.p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="careers-email" className="field-label">
                        <Mail size={14} className="text-navy" />
                        {t("careers_page.form.email")}
                        <span className="text-[#b3261e]">*</span>
                      </label>
                      <input
                        id="careers-email"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "careers-email-error" : undefined}
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder={t("careers_page.form.email_placeholder")}
                        className={`field ${errors.email ? "!border-[#b3261e]" : ""}`}
                      />
                      {errors.email && (
                        <motion.p
                          id="careers-email-error"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-[#b3261e] text-[13px] mt-2"
                        >
                          {errors.email}
                        </motion.p>
                      )}
                    </div>

                    {/* Area of Interest */}
                    <div>
                      <label htmlFor="careers-areaOfInterest" className="field-label">
                        <Briefcase size={14} className="text-navy" />
                        {t("careers_page.form.area_of_interest")}
                        <span className="text-[#b3261e]">*</span>
                      </label>
                      <input
                        id="careers-areaOfInterest"
                        aria-invalid={!!errors.areaOfInterest}
                        aria-describedby={errors.areaOfInterest ? "careers-areaOfInterest-error" : undefined}
                        type="text"
                        value={formData.areaOfInterest}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, areaOfInterest: e.target.value }));
                          if (errors.areaOfInterest) setErrors((prev) => ({ ...prev, areaOfInterest: undefined }));
                        }}
                        placeholder={t("careers_page.form.area_placeholder")}
                        className={`field ${errors.areaOfInterest ? "!border-[#b3261e]" : ""}`}
                      />
                      {errors.areaOfInterest && (
                        <motion.p
                          id="careers-areaOfInterest-error"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-[#b3261e] text-[13px] mt-2"
                        >
                          {errors.areaOfInterest}
                        </motion.p>
                      )}
                    </div>

                    {/* CV Upload */}
                    <div>
                      <label id="careers-cv-label" htmlFor="careers-cv" className="field-label">
                        <FileText size={14} className="text-navy" />
                        {t("careers_page.form.cv_upload")}
                        <span className="text-[#b3261e]">*</span>
                      </label>
                      <button
                        id="careers-cv"
                        aria-labelledby="careers-cv-label careers-cv"
                        aria-describedby={errors.cv ? "careers-cv-error" : undefined}
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          fileInputRef.current?.click();
                        }}
                        className={`w-full px-6 py-6 rounded-2xl border border-dashed bg-white ${
                          errors.cv ? "border-[#b3261e]" : "border-[#93a5b7]"
                        } text-center transition-all duration-300 hover:border-navy hover:bg-[#f7fafc] group cursor-pointer`}
                      >
                        {formData.cv ? (
                          <div className="flex items-center justify-center gap-3">
                            <FileText size={20} className="text-navy" />
                            <span className="text-ink text-[15px]">
                              {formData.cv.name}
                            </span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center gap-3">
                            <Upload
                              size={24}
                              className="text-navy"
                            />
                            <span className="text-ink text-[15px] font-bold">
                              {t("careers_page.form.cv_placeholder")}
                            </span>
                            <span className="text-muted text-[13px]">
                              PDF, DOC, DOCX
                            </span>
                          </div>
                        )}
                      </button>
                      {errors.cv && (
                        <motion.p
                          id="careers-cv-error"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-[#b3261e] text-[13px] mt-2"
                        >
                          {errors.cv}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  {/* Error feedback */}
                  {submitError && (
                    <div className="flex items-center gap-3 rounded-xl border border-[#e2a9a5] bg-[#fdf1f0] px-5 py-3 mt-6">
                      <AlertCircle size={18} className="text-[#b3261e] shrink-0" />
                      <p className="text-[#8f1f18] text-sm">{submitError}</p>
                    </div>
                  )}

                  {/* Submit button */}
                  <button type="submit" disabled={isSubmitting} className="btn group mt-10 w-full !min-h-[60px] !text-base">
                    {isSubmitting ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full"
                      />
                    ) : (
                      <>
                        {t("careers_page.form.submit")}
                        <ArrowUpRight size={16} />
                      </>
                    )}
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
      </section>
    </div>
  );
}
