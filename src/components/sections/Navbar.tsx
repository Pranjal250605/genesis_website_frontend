import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Logo from '@/components/images/web/logo.webp';
import { Menu, X, UserRound, Newspaper } from 'lucide-react';
import MenuOverlay from '@/components/sections/MenuOverlay';

type NavPage = "home" | "about-us" | "services" | "impact-innovation" | "careers" | "social-initiatives" | "join-us" | "updates" | "japan-portfolio" | "aarc";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: NavPage) => void;
  onHomeReset: () => void;
}

/* Same labels and pages as the menu; careers stays in the menu because
   its label matches the join-us button beside it. */
const inline: { key: string; page: NavPage }[] = [
  { key: "aboutus", page: "about-us" },
  { key: "services", page: "services" },
  { key: "impactInnovation", page: "impact-innovation" },
  { key: "socialInitiatives", page: "social-initiatives" },
  { key: "japanPortfolioUpper", page: "japan-portfolio" },
  { key: "aarcUpper", page: "aarc" },
];

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, onHomeReset }) => {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [slim, setSlim] = useState(false);

  useEffect(() => {
    const on = () => setSlim(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const go = (page: NavPage) => { setMenuOpen(false); onNavigate(page); };
  const cell = "hidden sm:flex h-full w-[92px] flex-col items-center justify-center gap-1 border-l border-line text-[12px] font-bold text-navy transition-colors hover:bg-sky";

  return (
    <>
      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={go} />
      <div className="h-16 sm:h-[88px]" aria-hidden />
      <nav className={`fixed inset-x-0 top-0 z-[1000] h-16 border-b border-line bg-white transition-[height] duration-300 ${slim ? "sm:h-[68px]" : "sm:h-[88px]"}`}>
        <div className="flex h-full items-center justify-between pl-5 sm:pl-8">
          {/* Logo */}
          <button
            className="flex h-full shrink-0 items-center gap-4 text-left"
            onClick={() => {
              setMenuOpen(false);
              if (currentPage === "home") onHomeReset();
              else onNavigate("home");
            }}
          >
            <img src={Logo} alt="Main Logo" className={`w-auto object-contain transition-[height] duration-300 ${slim ? "h-12" : "h-12 sm:h-16"}`} />
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="text-[12px] font-bold text-ink">{t('navbar.tagline')}</span>
              <span className="text-[11px] text-muted">{t('navbar.established')}</span>
            </span>
          </button>

          <div className="flex h-full items-center">
            {/* Inline links, separated by thin slashes */}
            <div className="mr-5 hidden items-center min-[1360px]:flex">
              {inline.map((l, i) => (
                <React.Fragment key={l.page}>
                  {i > 0 && <span aria-hidden className="h-4 w-px rotate-[20deg] bg-[#b4c1cd]" />}
                  <button
                    onClick={() => go(l.page)}
                    aria-current={currentPage === l.page ? "page" : undefined}
                    className="group relative h-11 whitespace-nowrap px-2.5 text-[14px] min-[1440px]:px-3.5 font-bold text-ink transition-colors hover:text-brand aria-[current=page]:text-brand"
                  >
                    {t(`menu.${l.key}`)}
                    <span aria-hidden className="absolute inset-x-2.5 bottom-1.5 min-[1440px]:inset-x-3.5 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
                  </button>
                </React.Fragment>
              ))}
            </div>

            <button onClick={() => go("join-us")} className={cell}>
              <UserRound size={20} strokeWidth={1.7} />
              {t('navbar.joinUs')}
            </button>
            <button onClick={() => go("updates")} className={cell}>
              <Newspaper size={20} strokeWidth={1.7} />
              {t('navbar.updates')}
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="grid h-full w-16 place-items-center bg-navy text-white transition-colors hover:bg-brand sm:w-[92px]"
            >
              {menuOpen ? <X size={26} strokeWidth={1.8} /> : <Menu size={26} strokeWidth={1.8} />}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
