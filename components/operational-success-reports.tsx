"use client"

import { Fingerprint, History, ShieldCheck, Building2 } from "lucide-react"
import { useTranslations } from "next-intl"
import FadeContent from "@/components/FadeContent"
import { SectionHeading } from "@/components/section-heading"

const CONTROLS = [
  { key: "soc2", icon: ShieldCheck },
  { key: "tenantIsolation", icon: Building2 },
  { key: "rbac", icon: Fingerprint },
  { key: "auditLogs", icon: History },
] as const

export function OperationalSuccessReports() {
  const t = useTranslations("landing.trust")

  return (
    <section id="institutional-trust" className="scroll-mt-20 overflow-hidden border-t border-white/[0.05] bg-surface py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20 lg:px-8">
        <SectionHeading align="start" eyebrow={t("eyebrow")} title={t("title")} className="lg:sticky lg:top-28 lg:self-start" />

        {/* Compact control list: hairline grid rather than another row of cards */}
        <dl className="panel grid overflow-hidden rounded-3xl sm:grid-cols-2">
          {CONTROLS.map(({ key, icon: Icon }, i) => (
            <FadeContent
              key={key}
              delay={i * 70}
              className="border-white/[0.07] p-7 sm:p-8 [&:not(:first-child)]:border-t sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(even)]:border-s"
            >
              <dt className="flex items-center gap-3">
                <span className="icon-tile h-10 w-10">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <span className="text-base font-semibold text-white">{t(`pillars.${key}.title`)}</span>
              </dt>
              <dd className="mt-4 text-[15px] leading-6 text-white/65">{t(`pillars.${key}.description`)}</dd>
            </FadeContent>
          ))}
        </dl>
      </div>
    </section>
  )
}
