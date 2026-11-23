"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { Bus, Plane } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const TABS = [
  { key: "commute", icon: Bus },
  { key: "travel", icon: Plane },
] as const

type TabKey = (typeof TABS)[number]["key"]

export function OperationsSwitcherSection() {
  const t = useTranslations("landing.operations")
  const [active, setActive] = useState<TabKey>("commute")

  const rows = [
    { label: t("rows.dimension"), key: "dimension" },
    { label: t("rows.capabilities"), key: "capabilities" },
    { label: t("rows.audience"), key: "audience" },
  ] as const

  return (
    <section id="operations" className="scroll-mt-20 overflow-hidden border-t border-white/[0.05] bg-surface-raised py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} className="mb-12" />

        <div
          role="tablist"
          className="grid grid-cols-1 gap-2 rounded-2xl border border-white/[0.07] bg-black/20 p-1.5 sm:grid-cols-2"
        >
          {TABS.map(({ key, icon: Icon }) => {
            const selected = active === key
            return (
              <button
                key={key}
                type="button"
                role="tab"
                id={`ops-tab-${key}`}
                aria-selected={selected}
                aria-controls={`ops-panel-${key}`}
                onClick={() => setActive(key)}
                className={`focus-ring flex items-center gap-3 rounded-xl px-5 py-4 text-start transition-colors duration-200 ${
                  selected
                    ? "panel text-white"
                    : "border border-transparent text-white/60 hover:bg-white/[0.03] hover:text-white"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                    selected ? "border-primary/40 bg-primary/10" : "border-white/[0.08] bg-white/[0.03]"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${selected ? "text-primary" : "text-white/60"}`} />
                </span>
                <span>
                  <span className="block text-sm font-semibold sm:text-base">{t(`tabs.${key}.label`)}</span>
                  <span className={`block text-xs ${selected ? "text-white/65" : "text-white/50"}`}>
                    {t(`tabs.${key}.tag`)}
                  </span>
                </span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            role="tabpanel"
            id={`ops-panel-${active}`}
            aria-labelledby={`ops-tab-${active}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="panel mt-4 divide-y divide-white/[0.06] rounded-2xl"
          >
            {rows.map((row) => (
              <div key={row.key} className="grid gap-2 px-6 py-6 sm:grid-cols-[200px_1fr] sm:gap-8">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-white/55">{row.label}</p>
                <p
                  className={`leading-7 ${
                    row.key === "dimension" ? "text-lg font-semibold text-white" : "text-[15px] text-white/70"
                  }`}
                >
                  {t(`tabs.${active}.${row.key}`)}
                </p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
