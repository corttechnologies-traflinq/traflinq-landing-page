"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTranslations } from "next-intl"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Button } from "@/components/ui/button"
import { ShieldCheck } from "@/components/icons"

const CONSENT_STORAGE_KEY = "traflinq-cookie-consent"
type Consent = "accepted" | "rejected"

function readConsent(): Consent | null {
  if (typeof window === "undefined") return null
  const value = window.localStorage.getItem(CONSENT_STORAGE_KEY)
  return value === "accepted" || value === "rejected" ? value : null
}

/**
 * Cookie consent banner. Gates analytics tracking behind an explicit opt-in:
 * Vercel Analytics and Speed Insights only mount once the visitor accepts.
 * The choice is remembered in localStorage so the banner stays dismissed.
 */
export function CookieConsent() {
  const t = useTranslations("common.cookies")
  const pathname = usePathname()
  const isSaudiRoute = pathname === "/sa" || pathname.startsWith("/sa/")
  const basePath = isSaudiRoute ? "/sa" : ""

  // `undefined` until we've read localStorage on the client, so SSR renders
  // nothing and we avoid a hydration flash of the banner.
  const [consent, setConsent] = useState<Consent | null | undefined>(undefined)

  useEffect(() => {
    setConsent(readConsent())
  }, [])

  const choose = (value: Consent) => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value)
    setConsent(value)
  }

  const showBanner = consent === null

  return (
    <>
      {consent === "accepted" && (
        <>
          <Analytics />
          <SpeedInsights />
        </>
      )}

      {showBanner && (
        <div
          role="dialog"
          aria-label={t("ariaLabel")}
          className="fixed inset-x-0 bottom-0 z-[100] p-4 sm:p-6"
        >
          <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-xl border border-border bg-card/95 p-5 shadow-lg backdrop-blur-md sm:flex-row sm:items-center sm:gap-6">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <span className="mt-0.5 hidden shrink-0 text-brand-ink sm:block" aria-hidden="true">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">{t("title")}</p>
                <p className="mt-1 text-sm leading-relaxed text-fg-secondary">
                  {t("description")}{" "}
                  <Link
                    href={`${basePath}/privacy`}
                    className="focus-ring rounded-sm font-medium text-foreground underline underline-offset-4 hover:text-brand-ink"
                  >
                    {t("privacyPolicy")}
                  </Link>
                </p>
              </div>
            </div>
            <div className="flex shrink-0 gap-3">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 sm:flex-none"
                onClick={() => choose("rejected")}
              >
                {t("reject")}
              </Button>
              <Button
                size="sm"
                className="flex-1 sm:flex-none"
                onClick={() => choose("accepted")}
              >
                {t("accept")}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
