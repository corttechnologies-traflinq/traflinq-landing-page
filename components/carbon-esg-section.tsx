"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { ArrowRight, Clock, Fuel, Leaf, Route, TreeDeciduous } from "@/components/icons"
import { Button } from "@/components/ui/button"
import FadeContent from "@/components/FadeContent"
import { SectionHeading } from "@/components/section-heading"
import { EASE } from "@/lib/motion"

const CALENDAR_URL = "https://calendar.app.google/qeHQgMANfWNr77yz6"

/** Emission factors used by the product (kg CO2e per litre) and the tree equivalency (kg CO2 per tree a year). */
const DIESEL_KG_PER_L = 2.68
const KG_PER_TREE_YEAR = 21.77

/**
 * Sample month for an 18-shuttle diesel fleet with 640 employees, worked out with the product's own formulas
 * (CO2e = litres x emission factor; trees = kg avoided per year / 21.77). Shown as "Sample figures", never as a client result.
 */
const SAMPLE = (() => {
  const drivingLitres = 3150
  const idleHours = 172
  const idleLitres = 585
  const routeLitres = 410
  const employees = 640
  const driving = drivingLitres * DIESEL_KG_PER_L
  const idling = idleLitres * DIESEL_KG_PER_L
  const routes = routeLitres * DIESEL_KG_PER_L
  const now = driving + idling
  const avoidable = routes + idling
  return {
    drivingLitres,
    idleHours,
    routeLitres,
    employees,
    driving,
    idling,
    routes,
    now,
    after: now - avoidable,
    avoidable,
    perYearTonnes: (avoidable * 12) / 1000,
    abatementPct: (avoidable / now) * 100,
    perEmployee: now / employees,
    trees: (avoidable * 12) / KG_PER_TREE_YEAR,
  }
})()

const n = (v: number, dp = 0) =>
  v.toLocaleString("en-US", { maximumFractionDigits: dp, minimumFractionDigits: dp })

const METHOD = [
  { key: "driving", icon: Fuel },
  { key: "idling", icon: Clock },
  { key: "avoided", icon: Route },
] as const

export function CarbonEsgSection() {
  const t = useTranslations("landing.esg")

  return (
    <section id="carbon-esg" className="scroll-mt-20 overflow-hidden border-t border-border bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading align="start" title={t("title")} description={t("description")} className="mb-14" />

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
          <FadeContent delay={150}>
            <SamplePanel />
          </FadeContent>

          <FadeContent delay={150}>
            <h3 className="text-base font-semibold text-foreground">{t("method.title")}</h3>
            <ol className="mt-6 divide-y divide-border border-y border-border">
              {METHOD.map(({ key, icon: Icon }) => (
                <li key={key} className="flex gap-4 py-6">
                  <span className="icon-tile h-10 w-10">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold text-foreground">{t(`method.items.${key}.title`)}</p>
                    <p className="mt-1.5 text-pretty text-[15px] leading-6 text-fg-secondary">
                      {t(`method.items.${key}.description`)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-pretty text-sm leading-6 text-muted-foreground">{t("method.note")}</p>
            <Button variant="outline" size="lg" asChild className="mt-6 h-10 gap-2 rounded-lg text-sm font-semibold">
              <Link href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">
                {t("method.cta")}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </Button>
          </FadeContent>
        </div>
      </div>
    </section>
  )
}

/** A night-framed replica of the in-app Carbon & ESG panel, filled with labelled sample figures. */
function SamplePanel() {
  const t = useTranslations("landing.esg.panel")
  const s = SAMPLE
  const afterPct = (s.after / s.now) * 100

  return (
    <div className="dark overflow-hidden rounded-2xl border border-border bg-[#111111] text-foreground shadow-[var(--shadow-card)]">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border px-5 py-4 sm:px-6">
        <span className="icon-tile hidden h-9 w-9 bg-transparent sm:flex">
          <Leaf className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">{t("title")}</p>
          <p className="text-xs text-muted-foreground">{t("range")}</p>
        </div>
        <span className="inline-flex h-[22px] shrink-0 items-center rounded-md border border-border bg-subtle px-2 text-xs font-medium text-fg-secondary">
          {t("sample")}
        </span>
      </div>

      <div className="flex flex-col gap-7 p-5 sm:p-6">
        {/* Headline: what could be avoided */}
        <div>
          <p className="text-sm font-medium text-muted-foreground">{t("heroLabel")}</p>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-4xl font-semibold leading-none tracking-[-0.03em] text-brand-ink tabular-nums sm:text-5xl">
              {n(s.avoidable)}
            </span>
            <span className="text-sm font-medium text-muted-foreground">{t("heroUnit")}</span>
          </p>
          <p className="mt-2 text-sm text-fg-secondary tabular-nums">{t("heroYear", { tonnes: n(s.perYearTonnes, 1) })}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Chip icon={<Route className="h-3.5 w-3.5" />} label={t("fromRoutes")} value={t("kg", { value: n(s.routes) })} />
            <Chip icon={<Clock className="h-3.5 w-3.5" />} label={t("fromIdling")} value={t("kg", { value: n(s.idling) })} />
            <Chip icon={<Fuel className="h-3.5 w-3.5" />} label={t("fuelSaved")} value={t("litres", { value: n(s.routeLitres) })} />
          </div>
        </div>

        {/* Now vs after: the one explanatory motion in this section */}
        <div className="rounded-xl border border-border p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-sm font-semibold text-foreground">{t("nowVsAfter")}</p>
            <p className="text-xs font-medium text-brand-ink tabular-nums">{t("less", { pct: n(s.abatementPct, 1) })}</p>
          </div>

          <dl className="mt-4 space-y-3.5">
            <div>
              <div className="flex items-baseline justify-between gap-3 text-xs">
                <dt className="text-muted-foreground">{t("now")}</dt>
                <dd className="font-medium text-foreground tabular-nums">{t("kg", { value: n(s.now) })}</dd>
              </div>
              <div className="mt-1.5 h-3 rounded-[4px] bg-fg-secondary/35" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-3 text-xs">
                <dt className="text-muted-foreground">{t("after")}</dt>
                <dd className="font-medium text-foreground tabular-nums">{t("kg", { value: n(s.after) })}</dd>
              </div>
              <div className="mt-1.5 flex h-3 gap-0.5" aria-hidden="true">
                <motion.div
                  className="h-full rounded-[4px] bg-fg-secondary/35"
                  initial={{ width: "100%" }}
                  whileInView={{ width: `${afterPct}%` }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                />
                <motion.div
                  className="h-full rounded-[4px] bg-brand"
                  initial={{ width: "0%", opacity: 0 }}
                  whileInView={{ width: `${100 - afterPct}%`, opacity: 1 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
                />
              </div>
            </div>
          </dl>
        </div>

        {/* Footprint split */}
        <dl className="grid overflow-hidden rounded-xl border border-border sm:grid-cols-3">
          <Stat label={t("driving")} value={n(s.driving)} unit={t("unitKg")} hint={t("drivingHint", { litres: n(s.drivingLitres) })} />
          <Stat label={t("idling")} value={n(s.idling)} unit={t("unitKg")} hint={t("idlingHint", { hours: n(s.idleHours) })} />
          <Stat label={t("perEmployee")} value={n(s.perEmployee, 1)} unit={t("unitKg")} hint={t("perEmployeeHint", { employees: n(s.employees) })} />
        </dl>
      </div>

      {/* Tree equivalent */}
      <div className="flex items-center gap-2.5 border-t border-border px-5 py-4 text-sm text-fg-secondary sm:px-6">
        <TreeDeciduous className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
        <span className="tabular-nums">{t("trees", { trees: n(s.trees) })}</span>
      </div>
    </div>
  )
}

function Chip({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-border px-2 py-1 text-xs">
      <span className="text-muted-foreground" aria-hidden="true">
        {icon}
      </span>
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold text-foreground tabular-nums">{value}</span>
    </span>
  )
}

function Stat({ label, value, unit, hint }: { label: string; value: string; unit: string; hint: string }) {
  return (
    <div className="border-border p-4 [&:not(:first-child)]:border-t sm:[&:not(:first-child)]:border-s sm:[&:not(:first-child)]:border-t-0">
      <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
      <dd className="mt-1.5 text-lg font-semibold tracking-[-0.015em] text-foreground tabular-nums">
        {value} <span className="text-[0.6em] font-medium tracking-normal text-muted-foreground">{unit}</span>
      </dd>
      <dd className="mt-0.5 text-xs text-muted-foreground tabular-nums">{hint}</dd>
    </div>
  )
}
