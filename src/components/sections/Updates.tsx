import { useState, useEffect } from "react";
import { useTranslation, Trans } from "react-i18next";
import { PageHero } from "@/components/ui/kit";
import { supabase } from "@/lib/supabase";
import type { UpdateRow } from "@/lib/types";

/* One news item as a ruled row: date and category at the left, story at the right */
function NewsRow({ item, lang }: { item: UpdateRow; lang: string }) {
  const { t } = useTranslation();
  const isJa = lang === "ja";
  const headline = isJa ? item.headline_ja : item.headline_en;
  const summary = isJa ? item.summary_ja : item.summary_en;
  const date = isJa ? item.date_ja : item.date_en;
  const category = isJa ? item.category_ja : item.category_en;

  return (
    <article className="grid gap-x-12 gap-y-4 border-b border-line py-9 sm:py-11 md:grid-cols-[230px_1fr]">
      <div className="flex flex-wrap items-center gap-3 md:flex-col md:items-start">
        <p className="text-[17px] font-bold text-brand">{date}</p>
        <span className="rounded-full bg-sky px-4 py-1 text-[13px] font-bold text-navy">{category}</span>
        {item.featured && (
          <span className="rounded-full bg-navy px-4 py-1 text-[13px] font-bold text-white">{t('updatesSection.featured')}</span>
        )}
      </div>
      <div>
        <h3 className={item.featured ? "t-title" : "t-sub"}>{headline}</h3>
        <p className="t-lead mt-4">{summary}</p>
        <p className="mt-5 text-[13px] text-muted">
          <span>{t('updatesSection.transmissionId')}</span>{" "}
          <span>{item.transmission_id}</span>
        </p>
      </div>
    </article>
  );
}

function SkeletonRow() {
  return (
    <div className="grid animate-pulse gap-x-12 gap-y-4 border-b border-line py-11 md:grid-cols-[230px_1fr]">
      <div className="h-6 w-32 rounded bg-sky" />
      <div className="space-y-3">
        <div className="h-7 w-3/4 rounded bg-sky" />
        <div className="h-4 w-full rounded bg-mist" />
        <div className="h-4 w-5/6 rounded bg-mist" />
      </div>
    </div>
  );
}

/* ─── Page Component ─── */

export default function Updates() {
  const { t, i18n } = useTranslation();
  const [updates, setUpdates] = useState<UpdateRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchUpdates() {
      setLoading(true);
      setError(false);

      const { data, error: fetchError } = await supabase
        .from("updates")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) {
        setError(true);
      } else {
        setUpdates(data as UpdateRow[]);
      }
      setLoading(false);
    }

    fetchUpdates();
  }, []);

  return (
    <section className="bg-white">
      <PageHero
        eyebrow={t('updatesSection.eyebrow')}
        title={<Trans i18nKey="updatesSection.title" components={{ 1: <span className="accent" /> }} />}
        sub={t('updatesSection.subtitle')}
      />

      <div className="wrap pb-24 pt-12 sm:pb-32">
        <div className="border-t border-navy">
          {loading ? (
            <>
              <SkeletonRow />
              <SkeletonRow />
            </>
          ) : error ? (
            <p className="t-lead border-b border-line py-16">{t('updatesSection.error')}</p>
          ) : updates.length === 0 ? (
            <p className="t-lead border-b border-line py-16">{t('updatesSection.no_updates')}</p>
          ) : (
            updates.map((item) => <NewsRow key={item.id} item={item} lang={i18n.language} />)
          )}
        </div>
      </div>
    </section>
  );
}
