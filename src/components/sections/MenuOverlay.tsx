import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { Orb } from "@/components/ui/kit";
import MapTexture from "@/components/images/image 27.png";

const menuItemKeys = [
  "aboutusUpper",
  "servicesUpper",
  "careersUpper",
  "socialInitiativesUpper",
  "impactInnovationUpper",
  "japanPortfolioUpper",
  "aarcUpper",
];

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (
    page:
      | "home"
      | "about-us"
      | "services"
      | "impact-innovation"
      | "careers"
      | "social-initiatives"
      | "join-us"
      | "updates"
      | "japan-portfolio"
      | "aarc"
  ) => void;
}

export default function MenuOverlay({
  isOpen,
  onClose,
  onNavigate,
}: MenuOverlayProps) {
  const { t } = useTranslation();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleClick = (index: number) => {
    const pages = ["about-us", "services", "careers", "social-initiatives", "impact-innovation", "japan-portfolio", "aarc"] as const;
    onNavigate(pages[index]);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[999] overflow-y-auto bg-gradient-to-br from-white via-[#f3f8fb] to-sky"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {/* Navy globe at the right edge */}
          <div aria-hidden className="pointer-events-none fixed -bottom-[34vw] -right-[16vw] h-[70vw] w-[70vw] overflow-hidden rounded-full bg-sky lg:-bottom-[24vw] lg:h-[56vw] lg:w-[56vw]">
            <img src={MapTexture} alt="" className="h-full w-full object-cover opacity-80" />
          </div>

          <div className="wrap relative flex min-h-full flex-col pt-24 sm:pt-36">
            <div className="grid flex-1 content-start gap-x-14 md:grid-cols-2 lg:max-w-[960px]">
              {menuItemKeys.map((key, i) => (
                <button
                  key={key}
                  onClick={() => handleClick(i)}
                  className="group rise flex min-h-[60px] items-center justify-between gap-4 border-b border-line py-3 text-left text-lg font-bold text-ink transition-colors hover:text-brand sm:min-h-[76px] sm:text-[22px]"
                  style={{ animationDelay: `${60 + i * 40}ms` }}
                >
                  {t(`menu.${key}`)}
                  <Orb />
                </button>
              ))}
              <a
                href="https://edify.jp/"
                target="_blank"
                rel="noopener noreferrer"
                className="group rise flex min-h-[60px] items-center justify-between gap-4 border-b border-line py-3 text-lg font-bold text-brand sm:min-h-[76px] sm:text-[22px]"
                style={{ animationDelay: "340ms" }}
              >
                {t('menu.edify')}
                <Orb out />
              </a>

              {/* Mobile-only: Updates + Join Us */}
              <div className="mt-7 flex gap-3 sm:hidden">
                <button onClick={() => { onNavigate("updates"); onClose(); }} className="btn btn-line flex-1 !px-4">
                  {t('menu.updatesUpper')}
                </button>
                <button onClick={() => { onNavigate("join-us"); onClose(); }} className="btn flex-1 !px-4">
                  {t('menu.joinUsUpper')}
                </button>
              </div>
            </div>

            <div className="flex gap-8 py-10 text-sm text-body">
              <span>{t('socials.instagram')}</span>
              <span>{t('socials.linkedin')}</span>
              <span>{t('socials.twitter')}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
