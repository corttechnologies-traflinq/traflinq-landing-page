"use client"

import { useTranslations } from "next-intl"
import FadeContent from "@/components/FadeContent"
import { SectionHeading } from "@/components/section-heading"
import {
  BarChart3,
  BellRing,
  Car,
  FileCheck2,
  Plane,
  Repeat,
  SearchCheck,
  ShieldCheck,
  Wallet,
  type LucideIcon,
} from "lucide-react"

type Item = { icon: LucideIcon; key: string }
type Group = { key: "traveler" | "company" | "operations"; items: Item[] }

const groups: Group[] = [
  {
    key: "traveler",
    items: [
      { icon: Plane, key: "everyMode" },
      { icon: Repeat, key: "roundTrips" },
      { icon: BellRing, key: "liveTracking" },
    ],
  },
  {
    key: "company",
    items: [
      { icon: ShieldCheck, key: "approval" },
      { icon: Wallet, key: "budgets" },
      { icon: BarChart3, key: "spend" },
    ],
  },
  {
    key: "operations",
    items: [
      { icon: FileCheck2, key: "preview" },
      { icon: SearchCheck, key: "audit" },
      { icon: Car, key: "vendors" },
    ],
  },
]

export function TravelSection() {
  const t = useTranslations("landing.travel")

  return (
    <section id="travel" className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.05] bg-surface-raised py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} className="mb-16" />

        {/* Open three-column layout: role columns separated by hairlines instead of boxed cards */}
        <div className="grid gap-y-14 border-t border-white/[0.08] lg:grid-cols-3">
          {groups.map((group, gi) => (
            <FadeContent
              key={group.key}
              delay={gi * 90}
              className="pt-10 lg:px-10 lg:first:ps-0 lg:last:pe-0 lg:[&:not(:first-child)]:border-s lg:[&:not(:first-child)]:border-white/[0.08]"
            >
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary">
                {t(`groups.${group.key}.label`)}
              </p>
              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white">
                {t(`groups.${group.key}.title`)}
              </h3>

              <ul className="mt-8 space-y-7">
                {group.items.map((item) => (
                  <li key={item.key} className="flex gap-4">
                    <div className="icon-tile h-10 w-10">
                      <item.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-white">
                        {t(`groups.${group.key}.items.${item.key}.title`)}
                      </h4>
                      <p className="mt-1.5 text-[15px] leading-6 text-white/65">
                        {t(`groups.${group.key}.items.${item.key}.description`)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  )
}
