"use client"

import Link from "next/link"
import { Linkedin, Facebook } from "@/components/icons"
import { useTranslations } from "next-intl"
import { usePathname } from "next/navigation"
import { BrandLogo } from "@/components/brand-logo"
import { HomeLink } from "@/components/home-link"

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
    <footer className="border-t border-border bg-surface-sunken">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12">

          <div className="lg:max-w-[280px] shrink-0">
            <HomeLink aria-label={tCommon("misc.brandAlt")} className="focus-ring inline-block -ms-4 rounded-md">
              <BrandLogo alt={tCommon("misc.brandAlt")} className="h-16" />
            </HomeLink>
            <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
              {t("tagline")}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <Link
                href="https://www.linkedin.com/company/traflinq/"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-fg-secondary transition-colors hover:border-line-strong hover:text-foreground"
                aria-label={t("social.linkedin")}
              >
                <Linkedin className="h-4 w-4" />
              </Link>
              <Link
                href="https://www.facebook.com/profile.php?id=61589084191213"
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-fg-secondary transition-colors hover:border-line-strong hover:text-foreground"
                aria-label={t("social.facebook")}
              >
                <Facebook className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-16">
            {footerColumns.map((col) => (
              <div key={col.heading}>
                <p className="mb-4 text-xs font-medium text-muted-foreground">{col.heading}</p>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="focus-ring rounded-sm text-sm leading-snug text-fg-secondary transition-colors hover:text-foreground"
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

        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            {t("copyright", { year: new Date().getFullYear() })}
          </p>
          <div className="flex items-center gap-6">
            <Link href={`${basePath}/privacy`} className="focus-ring rounded-sm text-xs text-muted-foreground transition-colors hover:text-foreground">
              {t("privacyPolicy")}
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}
