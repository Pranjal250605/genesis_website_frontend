import { useTranslation } from "react-i18next";
import { PageHero } from "@/components/ui/kit";

import homaImg from "@/components/images/web/homa.webp";
import reagvisImg from "@/components/images/web/reagvis.webp";
import vanrakshakImg from "@/components/images/web/vanrakshak.webp";
import biharHeritageImg from "@/components/images/web/bihar-heritage.webp";

const japanPortfolio = [
  {
    productName: "Smart Non-Contact Condition Monitoring System (BI-NCM)",
    brandOwner: "Simhatel Pvt. Ltd. and CAIR, IIT Mandi",
    channelPartner: "GENESIS Edify Group",
    image: null,
  },
  {
    productName: "adapID AI \u2013 Behavioral Biometrics Platform",
    brandOwner: "IIT Mandi (CAIR) & Industry Partners",
    channelPartner: "GENESIS Edify Group",
    image: null,
  },
  {
    productName: "DenseSight - AI Video Intelligence Platform",
    brandOwner: "Simhatel Pvt. Ltd.",
    channelPartner: "GENESIS Edify Group",
    image: null,
  },
  {
    productName: "HOMA 1.0 & 2.0 - Autonomous Aerial Firefighting Systems",
    brandOwner: "Simhatel Pvt. Ltd.",
    channelPartner: "GENESIS Edify Group",
    image: homaImg,
  },
  {
    productName: "REAGVIS DeepTrust - AI Platform for Deepfake and Forgery Detection",
    brandOwner: "Reagvis Labs Pvt. Ltd.",
    channelPartner: "GENESIS Edify Group",
    image: reagvisImg,
  },
  {
    productName: "Van Rakshak - AI-Powered Drone System",
    brandOwner: "Simhatel Pvt. Ltd.",
    channelPartner: "GENESIS Edify Group",
    image: vanrakshakImg,
  },
  {
    productName: "Project Nayan - AI-AR Platform",
    brandOwner: "Simhatel Pvt. Ltd.",
    channelPartner: "GENESIS Edify Group",
    image: null,
  },
  {
    productName: "Immersive Bihar Heritage - AR/VR Restoration and Drone Telepresence",
    brandOwner: "Simhatel Pvt. Ltd.",
    channelPartner: "GENESIS Edify Group",
    image: biharHeritageImg,
  },
];

export default function JapanPortfolio() {
  const { t } = useTranslation();
  const projects = [...japanPortfolio].sort((a, b) => (a.image ? 0 : 1) - (b.image ? 0 : 1));

  return (
    <section>
      <PageHero title={t("japanPortfolioSection.title")} sub={t("japanPortfolioSection.subtitle")} />

      <div className="wrap grid gap-5 pb-24 pt-12 sm:pb-32 md:grid-cols-2 lg:gap-7">
        {projects.map((project, i) => {
          const num = String(i + 1).padStart(2, "0");
          return (
            <article key={project.productName} className="card group flex flex-col sm:rounded-[36px]">
              <div className="relative grid aspect-[16/9] shrink-0 place-items-center overflow-hidden bg-sky">
                {project.image ? (
                  <img loading="lazy" decoding="async"
                    src={project.image}
                    alt={project.productName}
                    className="absolute inset-0 h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                ) : (
                  <span className="text-lg font-medium text-navy/70">{num} / IMAGE</span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-9">
                <span className="text-[15px] font-bold text-[#8a6613]">{num}</span>
                <h3 className="mb-6 mt-2 text-xl font-bold leading-[1.45] sm:text-[22px]">{project.productName}</h3>
                <dl className="mt-auto grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-[13px] text-muted">{t("japanPortfolioSection.brandOwner")}</dt>
                    <dd className="mt-1 text-[15px] leading-[1.6]">{project.brandOwner}</dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-muted">{t("japanPortfolioSection.channelPartner")}</dt>
                    <dd className="mt-1 text-[15px] leading-[1.6]">{project.channelPartner}</dd>
                  </div>
                </dl>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
