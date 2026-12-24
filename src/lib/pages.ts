import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import seo from "@/seo.json"

export type Page = keyof typeof seo

export const pathOf = (page: Page) => seo[page].path

/** The page an address points to. Trailing slashes are ignored; anything unknown is the home page. */
export function pageFromPath(pathname: string): Page {
  const path = pathname.replace(/\/+$/, "") || "/"
  return (Object.keys(seo) as Page[]).find((page) => seo[page].path === path) ?? "home"
}

/** Keeps the browser tab title and description in step with the page and language. */
export function usePageMeta(page: Page) {
  const { i18n } = useTranslation()
  const { title, description } = seo[page][i18n.language === "en" ? "en" : "ja"]

  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute("content", description)
  }, [title, description])
}
