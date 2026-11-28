"use client"

import Image from "next/image"
import { useTranslations } from "next-intl"
import { Route, ShieldCheck, ScanSearch } from "@/components/icons"
import FadeContent from "@/components/FadeContent"
import { SectionHeading } from "@/components/section-heading"

const SECONDARY = [
  { key: "policy", icon: ShieldCheck },
  { key: "audit", icon: ScanSearch },
] as const

export function PillarsSection() {
  const t = useTranslations("landing.pillars")

  return (
    <section id="command-center" className="scroll-mt-20 overflow-hidden border-t border-border bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading align="start" title={t("title")} className="mb-14" />

        <div className="grid gap-5 lg:grid-cols-2">
          {/* Feature card: real product screenshot, shown crisply */}
          <FadeContent delay={150} className="panel overflow-hidden rounded-2xl lg:col-span-2">
            <div className="grid items-center gap-10 p-8 sm:p-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <div>
                <PillarIndex n={1} />
                <div className="icon-tile mt-6 h-12 w-12 border-brand/30 bg-brand/10 text-brand-ink">
                  <Route className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-6 text-xs font-medium text-muted-foreground">{t("items.search.tag")}</p>
                <h3 className="mt-2 text-balance text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-[1.75rem]">
                  {t("items.search.title")}
                </h3>
                <p className="mt-4 max-w-md text-pretty text-[15px] leading-7 text-fg-secondary">
                  {t("items.search.description")}
                </p>
              </div>

              <div className="relative">
                <div className="dark relative overflow-hidden rounded-2xl border border-border bg-[#111111] shadow-[var(--shadow-card)]">
                  <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-muted" />
                    <span className="h-2.5 w-2.5 rounded-full bg-muted" />
                    <span className="h-2.5 w-2.5 rounded-full bg-muted" />
                  </div>
                  <Image
                    src="/command-center-preview.png"
                    alt={t("items.search.title")}
                    width={1024}
                    height={472}
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="h-auto w-full"
                  />
                </div>
              </div>
            </div>
          </FadeContent>

          {SECONDARY.map(({ key, icon: Icon }, i) => (
            <FadeContent
              key={key}
              delay={150}
              className="panel group rounded-2xl p-8 transition-colors duration-300 hover:border-line-strong sm:p-10"
            >
              <PillarIndex n={i + 2} />
              <div className="icon-tile mt-6 h-12 w-12 transition-colors group-hover:border-brand/30 group-hover:text-brand-ink">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-6 text-xs font-medium text-muted-foreground">{t(`items.${key}.tag`)}</p>
              <h3 className="mt-2 text-balance text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl">
                {t(`items.${key}.title`)}
              </h3>
              <p className="mt-4 text-pretty text-[15px] leading-7 text-fg-secondary">{t(`items.${key}.description`)}</p>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  )
}

function PillarIndex({ n }: { n: number }) {
  return (
    <span className="text-xs font-medium tabular-nums text-muted-foreground" aria-hidden="true">
      0{n}
    </span>
  )
}
