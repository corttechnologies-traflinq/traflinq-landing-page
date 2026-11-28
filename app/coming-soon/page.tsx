"use client"

import Link from "next/link"
import { useTranslations } from "next-intl"
import { BrandLogo } from "@/components/brand-logo"
import { ArrowRight, Twitter, Linkedin, Github } from "@/components/icons"
import { usePathname } from "next/navigation"

export default function ComingSoon() {
  const t = useTranslations("comingSoon")
  const pathname = usePathname()
  const isSaudiRoute = pathname === "/sa/coming-soon" || pathname.startsWith("/sa/")
  const basePath = isSaudiRoute ? "/sa" : ""

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6 relative overflow-hidden">

      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #e8692e 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}
      />

      <div className="z-10 max-w-4xl w-full text-center space-y-12">
        <div className="flex justify-center mb-8">
          <BrandLogo alt={t("logoAlt")} className="h-16" />
        </div>

        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground">
            {t.rich("title", {
              highlight: (chunks) => (
                <span className="text-brand-ink underline decoration-primary/20 decoration-8 underline-offset-8">{chunks}</span>
              ),
            })}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t.rich("description", {
              savings: (chunks) => <span className="text-brand-ink font-semibold">{chunks}</span>,
            })}
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-card border border-border shadow-[var(--shadow-card)] rounded-2xl p-8 relative overflow-hidden group">
          <div className="absolute top-0 end-0 p-4 opacity-10">
            <ArrowRight className="rotate-[-45deg] rtl:rotate-[135deg] text-brand-ink" size={48} />
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-start">
              <div className="text-sm text-muted-foreground mb-1">{t("projectedSavings")}</div>
              <div className="text-5xl font-bold text-foreground flex items-baseline gap-2">
                40% <span className="text-brand-ink text-lg font-normal">{t("lessCost")}</span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-brand-ink">
                <div className="flex -space-x-2 rtl:space-x-reverse">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-6 h-6 rounded-full bg-brand/10 border border-brand/30 flex items-center justify-center text-[10px] text-brand-ink font-bold">
                      {i}
                    </div>
                  ))}
                </div>
                {t("optimizedRoutes")}
              </div>
            </div>
            <div className="h-24 flex items-end gap-2 px-4">
              {[40, 65, 45, 90, 55, 75, 45].map((h, i) => (
                <div
                  key={i}
                  className="w-3 bg-brand/10 rounded-t-full transition-all duration-500 group-hover:bg-primary group-hover:animate-pulse"
                  style={{ height: `${h}%`, transitionDelay: `${i * 100}ms` }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-6 pt-12 pb-12">
          <Link href="#" className="text-muted-foreground hover:text-brand-ink transition-colors">
            <Twitter size={24} />
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-brand-ink transition-colors">
            <Linkedin size={24} />
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-brand-ink transition-colors">
            <Github size={24} />
          </Link>
        </div>
      </div>

      <div className="mt-auto py-8 flex items-center gap-8 text-xs text-muted-foreground z-10">
        <Link href={`${basePath}/support`} className="hover:text-brand-ink transition-colors underline underline-offset-4">{t("support")}</Link>
        <Link href={`${basePath}/privacy`} className="hover:text-brand-ink transition-colors underline underline-offset-4">{t("privacy")}</Link>
      </div>
    </div>
  )
}
