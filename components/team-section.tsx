"use client"

import { motion } from "framer-motion"
import { Linkedin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useTranslations } from "next-intl"

export function TeamSection() {
  const t = useTranslations("landing.team")
  const tCommon = useTranslations("common")

  const leadership = [
    {
      name: "Aqeel Tarani",
      role: t("members.aqeel.role"),
      bio: t("members.aqeel.bio"),
      linkedin: "https://www.linkedin.com/in/aqeeltarani/",
      image: "/Aqeel Tarani for Website.jpg",
      initial: "A",
    },
    {
      name: "Hashir Ahmed Khan",
      role: t("members.hashir.role"),
      bio: t("members.hashir.bio"),
      linkedin: "https://www.linkedin.com/in/hashirahmedkhan/",
      image: "/Gemini_Generated_Image_3svsc53svsc53svs.png",
      initial: "H",
    },
  ]

  return (
    <section id="team" className="scroll-mt-20 overflow-hidden border-t border-white/[0.05] bg-surface-raised py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="mt-5 text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
            {t("title")}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-white/65 sm:text-lg sm:leading-8">{t("description")}</p>
        </motion.div>

        <div className="mx-auto grid max-w-3xl gap-10 sm:grid-cols-2">
          {leadership.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2, ease: [0.21, 0.45, 0.32, 0.9] }}
              className="group relative"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] shadow-2xl shadow-black/40">
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-40" />

                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-8xl font-bold text-white/5 select-none transition-transform duration-700 group-hover:scale-110">
                    {member.initial}
                  </div>
                )}

                <Link
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="focus-ring absolute top-4 end-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white/85 backdrop-blur-md transition-colors duration-200 hover:border-white/30 hover:bg-white hover:text-ink"
                >
                  <Linkedin className="h-4 w-4" />
                </Link>

                <div className="absolute bottom-0 inset-x-0 p-6 z-20">
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-white">{member.name}</h3>
                </div>
              </div>

              <div className="mt-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  {member.role}
                </p>
                <p className="text-[15px] leading-7 text-white/65">
                  {member.bio}
                </p>

                <Link
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring group/link mt-5 inline-flex items-center gap-2 rounded-sm text-xs font-semibold uppercase tracking-[0.14em] text-white/60 transition-colors hover:text-white"
                >
                  <span className="h-px w-4 bg-white/30 transition-all group-hover/link:w-8 group-hover/link:bg-primary" />
                  {tCommon("actions.connect")}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
