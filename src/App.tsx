import { Suspense, lazy, useEffect, useLayoutEffect, useState } from "react"
import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import "@/i18n"
import { pageFromPath, pathOf, usePageMeta, type Page } from "@/lib/pages"

// Layout Components
import Navbar from "@/components/sections/Navbar"

// Home Sections
import Hero from "@/components/sections/Hero"
import About from "@/components/sections/About"
import Core from "@/components/sections/Core"
import Global_Footprint from "@/components/sections/Global_Footprint"
import JapanOffices from "@/components/sections/JapanOffices"
import Partners from "@/components/sections/Partners"
import CeoVision from "@/components/sections/CeoVision"
import Contact from "@/components/sections/Contact"

import ChatWidget from "@/components/chat/ChatWidget"

gsap.registerPlugin(ScrollTrigger)

// Inner pages load on demand, so the first visit only downloads what it shows
const pageImports = {
  AboutUsPage: () => import("@/pages/AboutUsPage"),
  ServicesPage: () => import("@/pages/ServicesPage"),
  ImpactInnovationPage: () => import("@/pages/ImpactInnovationPage"),
  CareersPage: () => import("@/pages/CareersPage"),
  SocialInitiativesPage: () => import("@/pages/SocialInitiativesPage"),
  JoinUsPage: () => import("@/pages/JoinUsPage"),
  UpdatesPage: () => import("@/pages/UpdatesPage"),
  OpenApplicationPage: () => import("@/pages/OpenApplicationPage"),
  JapanPortfolioPage: () => import("@/pages/JapanPortfolioPage"),
  ContactUsPage: () => import("@/pages/ContactUsPage"),
  GxTrainingPage: () => import("@/pages/GxTrainingPage"),
  GxBrochurePage: () => import("@/pages/GxBrochurePage"),
  AARCPage: () => import("@/pages/AARCPage"),
}

/**
 * A tab left open across a release asks for page files that no longer exist.
 * Reloading picks up the new release; the address already points at the right page.
 */
function loadPage<T>(load: () => Promise<T>): () => Promise<T> {
  return () =>
    load().catch((error) => {
      const last = Number(sessionStorage.getItem("page-reload") || 0)
      if (Date.now() - last < 30_000) throw error
      sessionStorage.setItem("page-reload", String(Date.now()))
      window.location.reload()
      return new Promise<T>(() => {})
    })
}

const AboutUsPage = lazy(loadPage(pageImports.AboutUsPage))
const ServicesPage = lazy(loadPage(pageImports.ServicesPage))
const ImpactInnovationPage = lazy(loadPage(pageImports.ImpactInnovationPage))
const CareersPage = lazy(loadPage(pageImports.CareersPage))
const SocialInitiativesPage = lazy(loadPage(pageImports.SocialInitiativesPage))
const JoinUsPage = lazy(loadPage(pageImports.JoinUsPage))
const UpdatesPage = lazy(loadPage(pageImports.UpdatesPage))
const OpenApplicationPage = lazy(loadPage(pageImports.OpenApplicationPage))
const JapanPortfolioPage = lazy(loadPage(pageImports.JapanPortfolioPage))
const ContactUsPage = lazy(loadPage(pageImports.ContactUsPage))
const GxTrainingPage = lazy(loadPage(pageImports.GxTrainingPage))
const GxBrochurePage = lazy(loadPage(pageImports.GxBrochurePage))
const AARCPage = lazy(loadPage(pageImports.AARCPage))

function cleanupScrollState() {
  ScrollTrigger.getAll().forEach((st) => st.kill())
  ScrollTrigger.clearScrollMemory()
  window.scrollTo(0, 0)
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(() => pageFromPath(window.location.pathname))
  const [homeKey, setHomeKey] = useState(0)
  const [pageKey, setPageKey] = useState(0)
  usePageMeta(currentPage)

  const handleNavigate = (page: Page) => {
    cleanupScrollState()
    window.history.pushState({ page }, "", pathOf(page))
    setCurrentPage(page)
    setPageKey((k) => k + 1)
  }

  const handleHomeReset = () => {
    cleanupScrollState()
    setHomeKey((k) => k + 1)
    setPageKey((k) => k + 1)
  }

  // Handle browser back/forward
  useEffect(() => {
    const handlePop = (e: PopStateEvent) => {
      const page = (e.state?.page as Page) || pageFromPath(window.location.pathname)
      cleanupScrollState()
      setCurrentPage(page)
    }

    window.addEventListener("popstate", handlePop)
    return () => window.removeEventListener("popstate", handlePop)
  }, [])

  // Fetch the other pages once the first one has settled, so moving between them is instant
  useEffect(() => {
    const id = window.setTimeout(() => Object.values(pageImports).forEach((load) => load().catch(() => {})), 4000)
    return () => window.clearTimeout(id)
  }, [])

  // Force scroll to 0 synchronously before children paint on every page change
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [currentPage])

  // Single Lenis instance for ALL pages — recreated on every page change / home reset
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) =>
        Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.scrollTo(0, { immediate: true })

    lenis.on("scroll", ScrollTrigger.update)

    const update = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    // After Lenis is ready and children have mounted with their ScrollTriggers,
    // recalculate all pin positions and scroll heights
    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh(true)
    })

    return () => {
      cancelAnimationFrame(refreshId)
      lenis.destroy()
      gsap.ticker.remove(update)
    }
  }, [currentPage, homeKey, pageKey])

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} onHomeReset={handleHomeReset} />
      <ChatWidget />

      <main>
        {currentPage === "home" && (
          <div key={homeKey}>
            <Hero />
            <About />
            <Core />
            <Global_Footprint />
            <JapanOffices />
            <Partners />
            <CeoVision />
            <Contact onNavigate={handleNavigate} />
          </div>
        )}

        <Suspense fallback={<div className="min-h-screen" />}>
        {currentPage === "about-us" && (
          <AboutUsPage key={pageKey} onNavigate={handleNavigate} />
        )}

        {currentPage === "services" && (
          <ServicesPage key={pageKey} onNavigate={handleNavigate} />
        )}

        {currentPage === "impact-innovation" && (
          <ImpactInnovationPage key={pageKey} onNavigate={handleNavigate} />
        )}

        {currentPage === "careers" && (
          <CareersPage key={pageKey} onNavigate={handleNavigate} />
        )}

        {currentPage === "social-initiatives" && (
          <SocialInitiativesPage key={pageKey} onNavigate={handleNavigate} />
        )}

        {currentPage === "join-us" && (
          <JoinUsPage key={pageKey} onNavigate={handleNavigate} />
        )}

        {currentPage === "updates" && (
          <UpdatesPage key={pageKey} onNavigate={handleNavigate} />
        )}

        {currentPage === "open-application" && (
          <OpenApplicationPage key={pageKey} onNavigate={handleNavigate} />
        )}

        {currentPage === "japan-portfolio" && (
          <JapanPortfolioPage key={pageKey} onNavigate={handleNavigate} />
        )}

        {currentPage === "contact-us" && (
          <ContactUsPage key={pageKey} onNavigate={handleNavigate} />
        )}

        {currentPage === "gx-training" && (
          <GxTrainingPage key={pageKey} onNavigate={handleNavigate} />
        )}

        {currentPage === "gx-brochure" && (
          <GxBrochurePage key={pageKey} onNavigate={handleNavigate} />
        )}

        {currentPage === "aarc" && (
          <AARCPage key={pageKey} onNavigate={handleNavigate} />
        )}
        </Suspense>
      </main>
    </div>
  )
}
