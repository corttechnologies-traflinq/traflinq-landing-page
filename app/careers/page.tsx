"use client"

import { motion } from "framer-motion"
import { useTranslations } from "next-intl"
import { ArrowRight, Briefcase, Layers, Mail, Server, Smartphone } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const CAREERS_EMAIL = "tech@traflinq.com"

const ROLES = [
  { key: "fullstack", icon: Layers, stack: ["Next.js", "React", "NestJS", "PostgreSQL", "Prisma", "TypeScript"] },
  { key: "backend", icon: Server, stack: ["NestJS", "PostgreSQL", "Prisma", "Redis", "Socket.IO", "TypeScript"] },
  { key: "mobile", icon: Smartphone, stack: ["React Native", "Expo", "Expo Router", "Redux Toolkit", "TypeScript"] },
] as const

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/70" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function CareersPage() {
  const t = useTranslations("careers")

  const mailto = (role: string) =>
    `mailto:${CAREERS_EMAIL}?subject=${encodeURIComponent(t("emailSubject", { role }))}`

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="relative overflow-hidden px-6 pt-32 pb-24 md:pt-36">

        <div className="relative z-10 mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              {t.rich("title", {
                highlight: (chunks) => <span className="text-brand-ink">{chunks}</span>,
              })}
            </h1>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">{t("description")}</p>
          </motion.div>

          <h2 className="mt-16 mb-6 text-xs font-medium text-muted-foreground">
            {t("openRoles")}
          </h2>

          <div className="space-y-4">
            {ROLES.map(({ key, icon: Icon, stack }, i) => {
              const title = t(`roles.${key}.title`)
              return (
                <motion.article
                  key={key}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                  className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand/30 hover:bg-subtle sm:p-8"
                >
                  <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                    <div className="flex gap-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-brand/20 bg-brand/10">
                        <Icon className="h-6 w-6 text-brand-ink" />
                      </div>
                      <div>
                        <p className="text-[11px] font-medium text-brand-ink">
                          {t(`roles.${key}.type`)}
                        </p>
                        <h3 className="mt-1 text-xl font-bold text-foreground">{title}</h3>
                        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                          {t(`roles.${key}.description`)}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {stack.map((s) => (
                            <span
                              key={s}
                              className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
                              dir="ltr"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Button asChild className="shrink-0 gap-2 bg-primary text-foreground hover:bg-brand/90">
                      <a href={mailto(title)}>
                        {t("apply")}
                        <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                      </a>
                    </Button>
                  </div>

                  <div className="grid gap-8 border-t border-border pt-6 md:grid-cols-2">
                    <div>
                      <h4 className="mb-4 text-xs font-semibold text-fg-secondary">
                        {t("responsibilitiesHeading")}
                      </h4>
                      <BulletList items={t.raw(`roles.${key}.responsibilities`) as string[]} />
                    </div>
                    <div className="space-y-8">
                      <div>
                        <h4 className="mb-4 text-xs font-semibold text-fg-secondary">
                          {t("requirementsHeading")}
                        </h4>
                        <BulletList items={t.raw(`roles.${key}.requirements`) as string[]} />
                      </div>
                      <div>
                        <h4 className="mb-3 text-xs font-semibold text-muted-foreground">
                          {t("niceToHaveHeading")}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {(t.raw(`roles.${key}.niceToHave`) as string[]).map((item) => (
                            <span
                              key={item}
                              className="rounded-full border border-dashed border-line-strong px-3 py-1 text-xs text-muted-foreground"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>

          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 rounded-2xl border border-brand/20 bg-brand/[0.04] p-8 sm:p-10"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10">
                <Mail className="text-brand-ink" size={20} />
              </div>
              <h2 className="text-2xl font-bold">{t("applyHeading")}</h2>
            </div>
            <p className="mt-5 max-w-2xl text-muted-foreground leading-7">
              {t.rich("applyBody", {
                email: (chunks) => (
                  <a
                    href={`mailto:${CAREERS_EMAIL}`}
                    dir="ltr"
                    className="font-semibold text-brand-ink underline-offset-4 hover:underline"
                  >
                    {chunks}
                  </a>
                ),
              })}
            </p>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{t("applyOther")}</p>
          </motion.section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
