"use client"

import Link from "next/link"
import Image from "next/image"
import { Linkedin, Facebook } from "lucide-react"
import { useTranslations } from "next-intl"
import { usePathname } from "next/navigation"

export function Footer() {
  const t = useTranslations("landing.footer")
  const tCommon = useTranslations("common")
  const pathname = usePathname()
  const isSaudiRoute = pathname === "/sa" || pathname.startsWith("/sa/")
  const basePath = isSaudiRoute ? "/sa" : ""

  const footerColumns = [
    {
      heading: t("columns.platform.heading"),
      links: [
        { name: t("columns.platform.overview"), href: `${basePath}/#home` },
        { name: t("columns.platform.intelligenceEngine"), href: `${basePath}/#command-center` },
        { name: t("columns.platform.securityCompliance"), href: `${basePath}/#institutional-trust` },
        { name: t("columns.platform.integrations"), href: `${basePath}/explore` },
      ],
    },
    {
      heading: t("columns.solutions.heading"),
      links: [
        { name: t("columns.solutions.enterpriseMobility"), href: `${basePath}/#operations` },
        { name: t("columns.solutions.selfAudit"), href: `${basePath}/#self-audit` },
        { name: t("columns.solutions.strategicBriefing"), href: `${basePath}/request-briefing` },
      ],
    },
    {
      heading: t("columns.company.heading"),
      links: [
        { name: t("columns.company.about"), href: `${basePath}/#team` },
        { name: t("columns.company.careers"), href: `${basePath}/careers` },
        { name: t("columns.company.contactSales"), href: `${basePath}/support` },
        { name: t("columns.company.scheduleCall"), href: "https://calendar.app.google/qeHQgMANfWNr77yz6", external: true },
      ],
    },
  ]

  return (
    <footer className="border-t border-white/[0.06] bg-surface-sunken">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12">

          <div className="lg:max-w-[280px] shrink-0">
            <Link href={`${basePath}/#home`} aria-label={tCommon("misc.brandAlt")} className="inline-block -ms-4">
              <Image
                src="/traflinq_dark_no_tagline-Photoroom.png"
                alt={tCommon("misc.brandAlt")}
                width={240}
                height={60}
                className="h-16 w-auto"
                style={{ width: "auto" }}
              />
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              {t("tagline")}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Link
                href="https://www.linkedin.com/company/traflinq/"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-white/65 transition-colors hover:border-white/25 hover:text-white"
                aria-label={t("social.linkedin")}
              >
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link
                href="https://www.facebook.com/profile.php?id=61589084191213"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-white/65 transition-colors hover:border-white/25 hover:text-white"
                aria-label={t("social.facebook")}
              >
                <Facebook className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-16">
            {footerColumns.map((col) => (
              <div key={col.heading}>
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-white/50">{col.heading}</p>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="focus-ring rounded-sm text-sm leading-snug text-white/65 transition-colors hover:text-white"
                        {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50">
            {t("copyright", { year: new Date().getFullYear() })}
          </p>
          <div className="flex items-center gap-6">
            <Link href={`${basePath}/privacy`} className="focus-ring rounded-sm text-xs text-white/50 transition-colors hover:text-white">
              {t("privacyPolicy")}
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}
