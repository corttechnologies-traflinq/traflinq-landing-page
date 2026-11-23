"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { useTranslations } from "next-intl"
import { useLocale } from "@/lib/locale-context"
import { usePathname } from "next/navigation"

export function Navbar() {
  const t = useTranslations("landing.nav")
  const tCommon = useTranslations("common")
  const { locale, setLocale } = useLocale()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const isSaudiRoute = pathname === "/sa" || pathname.startsWith("/sa/")
  const basePath = isSaudiRoute ? "/sa" : ""

  const navItems = [
    { id: "platform", name: t("platform"), href: `${basePath}/#command-center` },
    { id: "solutions", name: t("solutions"), href: `${basePath}/#operations` },
    { id: "travel", name: t("travel"), href: `${basePath}/#travel` },
    { id: "security", name: t("security"), href: `${basePath}/#institutional-trust` },
    { id: "about", name: t("about"), href: `${basePath}/#team` },
    { id: "briefing", name: t("briefing"), href: `${basePath}/request-briefing` },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header 
      className={`fixed top-0 inset-x-0 z-50 border-b transition-all duration-300 ${
        scrolled ? "bg-surface/90 backdrop-blur-xl supports-[backdrop-filter]:bg-surface/70 border-white/[0.08] py-3" : "bg-transparent border-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href={`${basePath}/#home`} aria-label={tCommon("misc.brandAlt")} className="focus-ring -m-1.5 flex items-center rounded-md p-1.5">
            <Image
              src="/traflinq_dark_no_tagline-Photoroom.png"
              alt={tCommon("misc.brandAlt")}
              width={180}
              height={46}
              className="h-10 sm:h-12 w-auto"
              style={{ width: "auto" }}
              priority
            />
          </Link>
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">{tCommon("misc.toggleMenu")}</span>
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="hidden lg:flex lg:gap-x-8">
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="focus-ring rounded-sm text-sm font-medium text-white/65 transition-colors hover:text-white"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-x-4">
          {isSaudiRoute && (
            <button
              type="button"
              onClick={() => setLocale(locale === "en" ? "ar" : "en")}
              className="focus-ring rounded-md px-2 py-1.5 text-xs font-bold text-white/65 hover:text-white hover:bg-white/5 transition-colors"
              title={locale === "en" ? tCommon("locale.switchToArabic") : tCommon("locale.switchToEnglish")}
            >
              <span className={locale === "en" ? "text-white" : "text-white/55"}>{tCommon("locale.english")}</span>
              <span className="mx-1.5 text-white/20">|</span>
              <span className={locale === "ar" ? "text-white" : "text-white/55"}>{tCommon("locale.arabic")}</span>
            </button>
          )}
          <Button
            size="lg"
            asChild
            className="h-10 rounded-lg bg-primary px-5 text-sm font-semibold text-ink hover:bg-[#ff9a2e] focus-visible:ring-primary/60"
          >
            <Link href="https://calendar.app.google/qeHQgMANfWNr77yz6" target="_blank" rel="noopener noreferrer">
              {tCommon("actions.bookDemo")}
            </Link>
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-surface border-t border-white/[0.08]"
          >
            <div className="space-y-1 px-6 pb-8 pt-4">
              {isSaudiRoute && (
                <div className="pb-4 border-b border-white/5">
                  <button
                    type="button"
                    onClick={() => setLocale(locale === "en" ? "ar" : "en")}
                    className="rounded-md px-2 py-1.5 text-sm font-bold text-white/50 hover:text-white transition-colors"
                  >
                    <span className={locale === "en" ? "text-white" : "text-white/55"}>{tCommon("locale.english")}</span>
                    <span className="mx-1.5 text-white/20">|</span>
                    <span className={locale === "ar" ? "text-white" : "text-white/55"}>{tCommon("locale.arabic")}</span>
                  </button>
                </div>
              )}
              {navItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={item.href}
                    className="focus-ring block rounded-lg py-3 text-lg font-medium text-white/75 transition-colors hover:text-white"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div 
                className="pt-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Button asChild className="h-12 w-full rounded-lg bg-primary text-base font-semibold text-ink hover:bg-[#ff9a2e]">
                  <Link href="https://calendar.app.google/qeHQgMANfWNr77yz6" target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)}>
                    {tCommon("actions.bookDemo")}
                  </Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
