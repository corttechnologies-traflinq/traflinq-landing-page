"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "@/components/icons"
import Link from "next/link"
import { useTranslations } from "next-intl"
import FadeContent from "@/components/FadeContent"

const CALENDAR_URL = "https://calendar.app.google/qeHQgMANfWNr77yz6"

export function CTASection() {
  const t = useTranslations("landing.cta")
  const tCommon = useTranslations("common")

  return (
    <section className="border-t border-border bg-surface-raised px-6 py-24 sm:py-32 lg:px-8">
      <FadeContent className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-card px-6 py-20 text-center shadow-[var(--shadow-card)] sm:px-16 sm:py-24">
        <div className="relative">
          <h2 className="mx-auto max-w-3xl text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-5xl lg:text-6xl">
            {t("title")} <span className="text-muted-foreground">{t("titleMuted")}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-7 text-fg-secondary sm:text-lg sm:leading-8">
            {t("description")}
          </p>
          <div className="mt-10 flex justify-center">
            <Button
              size="lg"
              asChild
              className="h-12 gap-2 rounded-lg bg-primary px-8 text-sm font-semibold text-primary-foreground hover:bg-primary-hover focus-visible:ring-brand/60"
            >
              <Link href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">
                {tCommon("actions.scheduleEnterpriseDemo")}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </Button>
          </div>
        </div>
      </FadeContent>
    </section>
  )
}
