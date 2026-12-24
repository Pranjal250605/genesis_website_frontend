import type { ReactNode } from "react";
import { ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react";

/* Shared pieces of the light corporate design. No copy lives here. */

/** Turns the <1>…</1> marks in the translations into an accent colour. */
export function rich(raw: string, cls = "accent") {
  return { __html: raw.replace("<1>", `<span class="${cls}">`).replace("</1>", "</span>") };
}

export function Orb({ out = false, className = "" }: { out?: boolean; className?: string }) {
  const I = out ? ArrowUpRight : ArrowRight;
  return (
    <span className={`orb ${className}`} aria-hidden="true">
      <I size={16} strokeWidth={2.2} />
    </span>
  );
}

export function SectionHead({
  eyebrow, title, sub, center = false, className = "",
}: { eyebrow?: ReactNode; title: ReactNode; sub?: ReactNode; center?: boolean; className?: string }) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <span className="t-label mb-2">{eyebrow}</span>}
      <h2 className="t-title">{title}</h2>
      {sub && <p className="t-lead mt-5">{sub}</p>}
    </div>
  );
}

/** Inner-page header: pale-blue ground, large circle at the right edge, slanted foot. */
export function PageHero({
  eyebrow, title, sub, back, children,
}: { eyebrow?: ReactNode; title: ReactNode; sub?: ReactNode; back?: ReactNode; children?: ReactNode }) {
  return (
    <header
      className="relative overflow-hidden bg-gradient-to-r from-sky to-[#eef5f9]"
      style={{ clipPath: "polygon(0 0,100% 0,100% calc(100% - clamp(24px,4.5vw,72px)),0 100%)" }}
    >
      <div aria-hidden className="absolute -right-[12vw] -top-[22vw] h-[52vw] w-[52vw] rounded-full bg-white/55" />
      <div aria-hidden className="absolute right-[16vw] -bottom-[17vw] h-[24vw] w-[24vw] rounded-full border border-white" />
      <div className="wrap rise relative pt-12 pb-20 sm:pt-20 sm:pb-32">
        {back}
        <div className="max-w-3xl">
          {eyebrow && <span className="t-label mb-3">{eyebrow}</span>}
          <h1 className="t-display">{title}</h1>
          {sub && <p className="t-lead mt-6 max-w-2xl">{sub}</p>}
        </div>
        {children}
      </div>
    </header>
  );
}

export function BackLink({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      className="group mb-8 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-navy transition-colors hover:text-brand"
    >
      <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
      {children}
    </button>
  );
}
