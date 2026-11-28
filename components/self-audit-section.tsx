"use client"

import { startTransition, useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { usePathname } from "next/navigation"
import { ArrowRight, Bus, ClipboardCheck, MapPin, Plane, Sparkles, Wallet } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import CountUp from "@/components/CountUp"
import {
  calculateCommuteMetrics,
  calculateTravelMetrics,
  CURRENCY_EXAMPLES,
  TRAVEL_CURRENCY_EXAMPLES,
  formatMoney,
  hasValidInputs,
  parseNumericInput,
  type AuditCurrency,
  type AuditMode,
} from "@/lib/self-audit"

const CALENDAR_URL = "https://calendar.app.google/qeHQgMANfWNr77yz6"

const MODES = [
  { key: "commute", icon: Bus },
  { key: "travel", icon: Plane },
] as const

const PILLAR_KEYS = [
  { key: "cost", icon: Wallet },
  { key: "convenience", icon: Sparkles },
  { key: "tracking", icon: MapPin },
] as const

export function SelfAuditSection() {
  const t = useTranslations("landing.selfAuditFlow")
  const pathname = usePathname()
  const isSaudiRoute = pathname === "/sa" || pathname.startsWith("/sa/")
  const basePath = isSaudiRoute ? "/sa" : ""
  const [inputsValid, setInputsValid] = useState(false)
  const [mode, setMode] = useState<AuditMode>("commute")
  const [localCurrency, setLocalCurrency] = useState<Exclude<AuditCurrency, "SAR">>("PKR")

  return (
    <section
      id="self-audit"
      className="scroll-mt-20 border-t border-border bg-surface py-24 sm:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0">
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mb-12 text-center"
        >
          <h2 className="text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-5xl">
            {t("title")}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-fg-secondary sm:text-lg sm:leading-8">
            {t("subtext")}
          </p>

          <div
            role="tablist"
            aria-label={t("title")}
            className="mx-auto mt-8 inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-subtle p-1"
          >
            {MODES.map(({ key, icon: Icon }) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={mode === key}
                onClick={() => setMode(key)}
                className={`focus-ring inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                  mode === key ? "bg-card text-foreground shadow-[var(--shadow-card)] ring-1 ring-border" : "text-fg-secondary hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {t(`modes.${key}`)}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="relative grid items-stretch gap-5 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="panel flex h-full flex-col rounded-2xl p-5 sm:p-7"
          >
            <AuditFormCard
              key={mode}
              mode={mode}
              isSaudiRoute={isSaudiRoute}
              localCurrency={localCurrency}
              onCurrencyChange={setLocalCurrency}
              onValidityChange={setInputsValid}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
            className="flex h-full flex-col gap-3"
          >
            <div className="panel flex-1 rounded-2xl p-5 sm:p-6">
              <p className="mb-4 text-xs font-medium text-muted-foreground">
                {t("output.pillarsHeading")}
              </p>
              <div className="space-y-2">
                {PILLAR_KEYS.map(({ key, icon: Icon }) => (
                  <div
                    key={key}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-subtle px-4 py-3"
                  >
                    <div className="icon-tile h-8 w-8 rounded-lg">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-foreground">{t(`${mode}.pillars.${key}.title`)}</h3>
                      <p className="mt-0.5 text-sm leading-snug text-fg-secondary">
                        {t(`${mode}.pillars.${key}.description`)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-brand/25 bg-brand/[0.05] px-5 py-5">
              {inputsValid ? (
                <Button
                  size="lg"
                  asChild
                  className="h-11 w-full gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                >
                  <Link href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">
                    {t("cta.claim")}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </Button>
              ) : (
                <Button
                  size="lg"
                  disabled
                  className="h-11 w-full gap-2 rounded-lg bg-subtle text-sm font-semibold text-fg-secondary disabled:opacity-100"
                >
                  {t("cta.claim")}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Button>
              )}
              <p className="mt-3 text-center text-sm text-fg-secondary">{t("cta.helper")}</p>
              <p className="mt-1.5 text-center text-xs text-muted-foreground">{t("output.trust")}</p>
              <div className="mt-2 text-center">
                <Link
                  href={`${basePath}/support`}
                  className="focus-ring rounded-sm text-sm text-brand-ink transition-colors hover:underline"
                >
                  {t("cta.contactSales")}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function AuditFormCard({
  mode,
  isSaudiRoute,
  localCurrency,
  onCurrencyChange,
  onValidityChange,
}: {
  mode: AuditMode
  isSaudiRoute: boolean
  localCurrency: Exclude<AuditCurrency, "SAR">
  onCurrencyChange: (currency: Exclude<AuditCurrency, "SAR">) => void
  onValidityChange: (valid: boolean) => void
}) {
  const t = useTranslations("landing.selfAuditFlow")
  const currency: AuditCurrency = isSaudiRoute ? "SAR" : localCurrency
  const examples = mode === "commute" ? CURRENCY_EXAMPLES : TRAVEL_CURRENCY_EXAMPLES

  const [monthlySpendInput, setMonthlySpendInput] = useState("")
  const [secondInput, setSecondInput] = useState("")
  const [thirdInput, setThirdInput] = useState("")
  const [monthlySpend, setMonthlySpend] = useState<number | null>(null)
  const [second, setSecond] = useState<number | null>(null)
  const [third, setThird] = useState<number | null>(null)

  const inputsComplete = hasValidInputs(monthlySpend, second, third)
  const money = (amount: number) => formatMoney(amount, currency)

  const commute =
    mode === "commute" && inputsComplete && monthlySpend !== null && second !== null && third !== null
      ? calculateCommuteMetrics(monthlySpend, second, third)
      : null
  const travel =
    mode === "travel" && inputsComplete && monthlySpend !== null && third !== null
      ? calculateTravelMetrics(monthlySpend, third)
      : null
  const metrics = commute ?? travel

  const percent = (n: number) => `${Math.round(n * 100)}%`
  const tiles: { label: string; value: string }[] = commute
    ? [
        { label: t("commute.metrics.first"), value: percent(commute.routeEfficiencyGain) },
        {
          label: t("commute.metrics.second"),
          value: `${percent(commute.currentUtilization)} → ${percent(commute.projectedUtilization)}`,
        },
        { label: t("commute.metrics.third"), value: money(commute.monthlyLeakageRecovery) },
      ]
    : travel
      ? [
          { label: t("travel.metrics.first"), value: money(travel.policyLeakagePrevented) },
          {
            label: t("travel.metrics.second"),
            value: t("travel.metrics.hours", { hours: Math.round(travel.hoursSaved).toLocaleString("en-US") }),
          },
          { label: t("travel.metrics.third"), value: money(travel.vendorRateYield) },
        ]
      : []

  useEffect(() => {
    onValidityChange(inputsComplete)
  }, [inputsComplete, onValidityChange])

  const field = (
    id: string,
    label: string,
    value: string,
    setValue: (v: string) => void,
    setParsed: (n: number | null) => void,
    placeholder: string,
  ) => (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-fg-secondary">
        {label}
      </label>
      <Input
        id={id}
        inputMode="numeric"
        type="text"
        value={value}
        onChange={(e) => {
          const v = e.target.value
          setValue(v)
          startTransition(() => {
            setParsed(parseNumericInput(v))
          })
        }}
        placeholder={placeholder}
        className="h-10 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-brand/50 ltr-content"
        dir="ltr"
      />
    </div>
  )

  return (
    <>
      <div className="space-y-3">
        {!isSaudiRoute && (
          <div className="flex justify-end">
            <div className="inline-flex items-center rounded-full bg-subtle p-0.5 text-xs font-medium">
              {(["PKR", "USD"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onCurrencyChange(code)}
                  className={`focus-ring rounded-full px-3 py-1.5 transition-colors ${
                    localCurrency === code
                      ? "bg-card text-foreground shadow-[var(--shadow-card)] ring-1 ring-border"
                      : "text-fg-secondary hover:text-foreground"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        )}

        {field(
          "monthly-spend",
          t(`${mode}.fields.monthlySpend`, { currency }),
          monthlySpendInput,
          setMonthlySpendInput,
          setMonthlySpend,
          t(`${mode}.fields.monthlySpendPlaceholder`, { example: examples[currency] }),
        )}

        <div className="grid grid-cols-2 gap-4">
          {field(
            "audit-second",
            t(`${mode}.fields.second`),
            secondInput,
            setSecondInput,
            setSecond,
            t(`${mode}.fields.secondPlaceholder`),
          )}
          {field(
            "audit-third",
            t(`${mode}.fields.third`),
            thirdInput,
            setThirdInput,
            setThird,
            t(`${mode}.fields.thirdPlaceholder`),
          )}
        </div>
      </div>

      <div className="mt-5 border-t border-border pt-4">
        {metrics ? (
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-fg-secondary">
                  {t("output.label")}
                </p>
                <span className="rounded-full border border-brand/20 bg-brand/10 px-2.5 py-0.5 text-[11px] font-semibold text-brand-ink">
                  {t(`${mode}.rateHint`)}
                </span>
              </div>
              <p dir="ltr" className="mt-1.5 text-start text-3xl font-bold tabular-nums text-brand-ink sm:text-4xl">
                {currency}{" "}
                <CountUp to={Math.round(metrics.annualSavings)} duration={1} separator="," />
              </p>
            </div>

            <div className="space-y-2">
              <SpendBar
                label={t("output.before")}
                value={money(monthlySpend ?? 0)}
                width="100%"
                tone="muted"
              />
              <SpendBar
                label={t("output.after")}
                value={money(metrics.optimizedMonthlySpend)}
                width={`${Math.round((1 - metrics.savingsRate) * 100)}%`}
                tone="primary"
              />
            </div>

            <div className="grid gap-2 sm:grid-cols-3">
              {tiles.map((tile) => (
                <div
                  key={tile.label}
                  className="rounded-xl border border-border bg-card px-3 py-2.5"
                >
                  <p className="text-[11px] font-medium leading-snug text-muted-foreground">
                    {tile.label}
                  </p>
                  <p className="mt-1 text-sm font-bold tabular-nums text-foreground">{tile.value}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex min-h-[120px] flex-col justify-center rounded-2xl border border-dashed border-border bg-card px-5 py-5 text-center">
            <p className="text-sm text-fg-secondary">{t(`${mode}.emptyPrompt`)}</p>
            <div className="mt-4 space-y-2 opacity-40">
              <div className="h-2 w-full rounded-full bg-muted" />
              <div className="h-2 w-[70%] rounded-full bg-brand/25" />
            </div>
          </div>
        )}
      </div>
    </>
  )
}

function SpendBar({
  label,
  value,
  width,
  tone,
}: {
  label: string
  value: string
  width: string
  tone: "muted" | "primary"
}) {
  const isPrimary = tone === "primary"

  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-3">
        <span className="text-xs text-fg-secondary">{label}</span>
        <span className={`text-xs font-semibold tabular-nums ${isPrimary ? "text-brand-ink" : "text-fg-secondary"}`}>
          {value}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-subtle">
        <div
          className={`h-full rounded-full ${isPrimary ? "bg-primary" : "bg-line-strong"}`}
          style={{ width }}
        />
      </div>
    </div>
  )
}
