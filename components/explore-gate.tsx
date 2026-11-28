"use client"

import { useMemo, useState } from "react"
import { useTranslations } from "next-intl"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { getPhoneMaxLength, getPhonePlaceholder, getPhoneValidationError, sanitizePhoneInput, type PhoneCountry } from "@/lib/phone"
import { useEmailOtp } from "@/hooks/use-email-otp"
import {
  BrainCircuit,
  Check,
  LayoutDashboard,
  Loader2,
  Play,
  ShieldCheck,
} from "@/components/icons"

type TrialResponse = {
  data: {
    expiresAt: string
  }
}

type VideoTab = "pool" | "shuttle"

const COUNTRIES = ["Pakistan", "Saudi Arabia"] as const satisfies readonly PhoneCountry[]

type TrialModules = "pool" | "shuttle" | "both"

const MODULE_OPTIONS: { value: TrialModules; labelKey: string; hintKey: string }[] = [
  { value: "pool", labelKey: "pool", hintKey: "poolHint" },
  { value: "shuttle", labelKey: "shuttle", hintKey: "shuttleHint" },
  { value: "both", labelKey: "both", hintKey: "bothHint" },
]

const BENEFIT_ICONS = [ShieldCheck, BrainCircuit, LayoutDashboard] as const

function getApiBase(): string {
  return process.env.NEXT_PUBLIC_API_URL ?? ""
}

function getPortalLoginUrl(): string {
  const base =
    process.env.NEXT_PUBLIC_PORTAL_URL ??
    (process.env.NODE_ENV === "production" ? "https://portal.traflinq.com" : "http://localhost:3000")
  return `${base.replace(/\/+$/, "")}/company/login`
}

function getVideoEmbedUrl(tab: VideoTab): string | null {
  const url =
    tab === "pool"
      ? process.env.NEXT_PUBLIC_EXPLORE_VIDEO_POOL
      : process.env.NEXT_PUBLIC_EXPLORE_VIDEO_SHUTTLE
  return url?.trim() || null
}

function isDirectVideoUrl(url: string): boolean {
  return /\.(mp4|webm|ogg|mov)(\?|#|$)/i.test(url)
}

function toEmbedSrc(url: string): string {
  if (url.includes("youtube.com/watch")) {
    const id = new URL(url).searchParams.get("v")
    return id ? `https://www.youtube.com/embed/${id}?autoplay=0&rel=0` : url
  }
  if (url.includes("youtu.be/")) {
    const id = url.split("youtu.be/")[1]?.split(/[?#]/)[0]
    return id ? `https://www.youtube.com/embed/${id}?autoplay=0&rel=0` : url
  }
  if (url.includes("youtube.com/embed/")) {
    const separator = url.includes("?") ? "&" : "?"
    return `${url}${separator}autoplay=0&rel=0`
  }
  if (url.includes("player.vimeo.com")) {
    const separator = url.includes("?") ? "&" : "?"
    return `${url}${separator}autoplay=0`
  }
  return url
}

function VideoEmbed({ tab }: { tab: VideoTab }) {
  const t = useTranslations("common.explore.video")
  const embedUrl = getVideoEmbedUrl(tab)

  if (!embedUrl) {
    return (
      <div className="dark relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-[#111111] flex items-center justify-center">
        <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-brand/30 bg-brand/10">
            <div className="absolute inset-0 animate-ping rounded-full border border-brand/20 opacity-40" />
            <Play className="ml-0.5 h-6 w-6 fill-brand text-brand-ink" />
          </div>
          <span className="text-[11px] font-medium text-muted-foreground">
            {t("placeholder")}
          </span>
        </div>
      </div>
    )
  }

  if (isDirectVideoUrl(embedUrl)) {
    return (
      <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
        <video
          key={tab}
          src={embedUrl}
          controls
          playsInline
          preload="metadata"
          className="h-full w-full object-contain bg-black"
        />
      </div>
    )
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
      <iframe
        key={tab}
        src={toEmbedSrc(embedUrl)}
        title={tab === "pool" ? t("poolTitle") : t("shuttleTitle")}
        className="h-full w-full"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}

export function ExploreGate() {
  const t = useTranslations("common.explore")
  const tValidation = useTranslations("common.validation")

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    organization: "",
    country: "Pakistan" as PhoneCountry,
    phone: "",
    modules: "pool" as TrialModules,
  })
  const [activeTab, setActiveTab] = useState<VideoTab>("pool")
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    emailVerified,
    otpSent,
    otpValue,
    setOtpValue,
    otpLoading,
    otpError,
    otpCountdown,
    sendOtp,
    verifyOtp,
    t: tOtp,
  } = useEmailOtp({ email: form.email, translationNamespace: "common.explore.otp" })

  const portalLoginUrl = useMemo(() => getPortalLoginUrl(), [])
  const phoneCountry = form.country

  const phoneInvalidMessage = useMemo(() => {
    return phoneCountry === "Saudi Arabia"
      ? tValidation("phoneInvalidSaudiArabia")
      : tValidation("phoneInvalidPakistan")
  }, [phoneCountry, tValidation])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    const phoneError = getPhoneValidationError(form.phone, {
      required: true,
      country: phoneCountry,
      messages: {
        required: tValidation("phoneRequired"),
        invalid: phoneInvalidMessage,
      },
    })
    if (phoneError) {
      setError(phoneError)
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch(`${getApiBase()}/trial/request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          role: form.role || undefined,
          phone: form.phone.replace(/\D/g, ""),
          organization: form.organization || undefined,
          country: form.country || undefined,
          modules: form.modules,
        }),
      })

      const json = (await res.json()) as TrialResponse
      if (!res.ok) {
        const msg = (json as any)?.message
        throw new Error(Array.isArray(msg) ? msg.join("; ") : (msg || "Request failed"))
      }

      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed")
    } finally {
      setSubmitting(false)
    }
  }

  const inputCls =
    "rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-brand/50 focus:bg-subtle transition-all w-full"

  return (
    <section className="py-16 sm:py-24 bg-background border-t border-border overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
            {t("title")}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Form & Video */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          {/* Left: Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-border bg-card p-8 sm:p-10"
          >
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              {t("formTitle")}
            </h2>

            {!submitted ? (
              <form className="mt-8 flex flex-col gap-5" onSubmit={onSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-medium text-muted-foreground">{t("fields.name")}</label>
                    <input
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder={t("placeholders.name")}
                      className={inputCls}
                      required
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-medium text-muted-foreground">{t("fields.email")}</label>
                      {emailVerified && (
                        <span className="flex items-center gap-1 text-[11px] font-medium text-success-ink">
                          <Check className="h-3 w-3" />
                          {tOtp("verified")}
                        </span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <input
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        placeholder={t("placeholders.email")}
                        className={`${inputCls} ltr-content ${emailVerified ? "opacity-60 cursor-not-allowed" : ""}`}
                        dir="ltr"
                        type="email"
                        required
                        readOnly={emailVerified}
                      />
                      {!emailVerified && (
                        <button
                          type="button"
                          onClick={sendOtp}
                          disabled={otpLoading || otpCountdown > 0 || !form.email}
                          className="whitespace-nowrap flex-shrink-0 px-4 py-3 rounded-xl bg-brand/10 border border-brand/20 text-brand-ink text-sm font-bold hover:bg-brand/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                          {otpLoading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : otpCountdown > 0 ? (
                            tOtp("resendIn", { seconds: otpCountdown })
                          ) : otpSent ? (
                            tOtp("resend")
                          ) : (
                            tOtp("verify")
                          )}
                        </button>
                      )}
                    </div>
                    {otpError ? (
                      <span className="text-xs text-danger-ink mt-1">{otpError}</span>
                    ) : (
                      !emailVerified &&
                      otpSent && (
                        <span className="text-xs text-brand-ink mt-1">{tOtp("sent")}</span>
                      )
                    )}
                    {!emailVerified && otpSent && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mt-2 flex gap-2"
                      >
                        <input
                          type="text"
                          value={otpValue}
                          onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, "").slice(0, 6))}
                          placeholder={tOtp("otpPlaceholder")}
                          className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-brand/50 focus:bg-subtle transition-all flex-1 ltr-content tracking-widest text-center text-lg"
                          dir="ltr"
                          maxLength={6}
                        />
                        <button
                          type="button"
                          onClick={verifyOtp}
                          disabled={otpLoading || otpValue.length !== 6}
                          className="px-6 py-3 rounded-xl bg-primary text-foreground text-sm font-bold hover:bg-brand/90 disabled:opacity-50 transition-all"
                        >
                          {otpLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : tOtp("confirm")}
                        </button>
                      </motion.div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-medium text-muted-foreground">{t("fields.role")}</label>
                    <input
                      value={form.role}
                      onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
                      placeholder={t("placeholders.role")}
                      className={inputCls}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-medium text-muted-foreground">{t("fields.organization")}</label>
                    <input
                      value={form.organization}
                      onChange={(e) => setForm((p) => ({ ...p, organization: e.target.value }))}
                      placeholder={t("placeholders.organization")}
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-medium text-muted-foreground">{t("fields.country")}</label>
                    <select
                      value={form.country}
                      onChange={(e) => setForm((p) => ({ ...p, country: e.target.value as PhoneCountry, phone: sanitizePhoneInput(p.phone, e.target.value as PhoneCountry) }))}
                      className="rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground focus:outline-none focus:border-brand/50 transition-all appearance-none w-full cursor-pointer"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c} value={c} className="bg-card">{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-medium text-muted-foreground">{t("fields.phone")}</label>
                    <input
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: sanitizePhoneInput(e.target.value, phoneCountry) }))}
                      placeholder={getPhonePlaceholder(phoneCountry)}
                      maxLength={getPhoneMaxLength(phoneCountry)}
                      className={`${inputCls} ltr-content`}
                      dir="ltr"
                      inputMode="numeric"
                      required
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[11px] font-medium text-muted-foreground">{t("fields.modules")}</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {MODULE_OPTIONS.map((opt) => {
                      const selected = form.modules === opt.value
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, modules: opt.value }))}
                          className={`rounded-xl border px-4 py-3 text-left transition-all ${
                            selected
                              ? "border-brand/60 bg-brand/10"
                              : "border-border bg-card hover:border-line-strong"
                          }`}
                        >
                          <div className={`text-sm font-bold ${selected ? "text-brand-ink" : "text-foreground"}`}>
                            {t(`modules.${opt.labelKey}`)}
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground leading-snug">
                            {t(`modules.${opt.hintKey}`)}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {error && (
                  <div className="rounded-xl border border-danger-ink/20 bg-danger-ink/10 px-4 py-3 text-sm text-danger-ink">
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={submitting || !emailVerified}
                  className="mt-2 bg-primary text-foreground hover:bg-brand/90 h-11 font-bold"
                >
                  {submitting ? "…" : t("cta")}
                </Button>
              </form>
            ) : (
              <div className="mt-8">
                <div className="rounded-xl border border-brand/20 bg-brand/[0.05] p-5">
                  <div className="text-lg font-bold text-foreground">{t("successTitle")}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{t("successSubtitle")}</div>
                </div>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a href={portalLoginUrl} className="inline-flex" target="_blank" rel="noopener noreferrer">
                    <Button
                      variant="outline"
                      className="border-brand/30 text-brand-ink hover:bg-primary hover:text-foreground hover:border-brand h-11 font-bold"
                    >
                      {t("goToLogin")}
                    </Button>
                  </a>
                  <a
                    href="https://calendar.app.google/qeHQgMANfWNr77yz6"
                    className="inline-flex"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      className="border-border text-fg-secondary hover:bg-subtle h-11 font-bold"
                    >
                      {t("bookDemo")}
                    </Button>
                  </a>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right: Video Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl border border-border bg-card p-8 sm:p-10"
          >
            <div className="flex flex-col sm:flex-row gap-2">
              {(["pool", "shuttle"] as const).map((tab) => {
                const selected = activeTab === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 rounded-xl border px-4 py-3 text-sm font-bold transition-all ${
                      selected
                        ? "border-brand/60 bg-brand/10 text-brand-ink"
                        : "border-border bg-card text-fg-secondary hover:border-line-strong hover:text-foreground"
                    }`}
                  >
                    {t(`video.tabs.${tab}`)}
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-6"
              >
                <h3 className="text-lg font-bold text-foreground tracking-tight">
                  {t(`video.${activeTab}.heading`)}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {t(`video.${activeTab}.description`)}
                </p>
                <div className="mt-6">
                  <VideoEmbed tab={activeTab} />
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Bottom: Why Global Fleets Switch */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-20 sm:mt-28"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground text-center">
            {t("benefits.title")}
          </h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {(["overbilling", "optimization", "control"] as const).map((key, i) => {
              const Icon = BENEFIT_ICONS[i]
              return (
                <div
                  key={key}
                  className="rounded-2xl border border-border bg-card p-8 text-center md:text-start"
                >
                  <div className="mx-auto md:mx-0 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 border border-brand/20">
                    <Icon className="h-6 w-6 text-brand-ink" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-foreground">{t(`benefits.${key}.title`)}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {t(`benefits.${key}.description`)}
                  </p>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
