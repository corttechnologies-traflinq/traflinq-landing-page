"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useTranslations } from "next-intl"
import FadeContent from "@/components/FadeContent"

const CALENDAR_URL = "https://calendar.app.google/qeHQgMANfWNr77yz6"

export function CTASection() {
  const t = useTranslations("landing.cta")
  const tCommon = useTranslations("common")

  return (
    <section className="border-t border-white/[0.05] bg-surface-raised px-6 py-24 sm:py-32 lg:px-8">
      <FadeContent className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/[0.08] bg-surface px-6 py-20 text-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] sm:px-16 sm:py-24">
        {/* Warm light from the top edge + faint grid */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
          <div className="absolute start-1/2 top-0 h-[320px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/[0.12] blur-[100px] rtl:translate-x-1/2" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)]" />
        </div>

        <div className="relative">
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
            {t("title")} <span className="text-white/55">{t("titleMuted")}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
            {t("description")}
          </p>
          <div className="mt-10 flex justify-center">
            <Button
              size="lg"
              asChild
              className="h-12 gap-2 rounded-lg bg-primary px-8 text-sm font-semibold text-ink shadow-[0_8px_30px_-8px_rgba(254,133,3,0.55)] hover:bg-[#ff9a2e] focus-visible:ring-primary/60"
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
