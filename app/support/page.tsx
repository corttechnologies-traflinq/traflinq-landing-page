"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { Mail, HelpCircle, Send, CheckCircle2 } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const FAQ_KEYS = ["optimize", "integrate", "ghostSeat", "security"] as const

export default function SupportPage() {
  const t = useTranslations("support")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget as HTMLFormElement)
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    }

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

    try {
      const response = await fetch(`${apiUrl}/support/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSubmitted(true)
      } else {
        const errorData = await response.json()
        alert(errorData.message || t("errors.submitFailed"))
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      alert(t("errors.serverError"))
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="relative overflow-hidden px-6 pt-32 pb-16 md:py-32 lg:py-36">

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                {t.rich("title", {
                  highlight: (chunks) => <span className="text-brand-ink">{chunks}</span>,
                })}
              </h1>
              <p className="text-muted-foreground text-lg">
                {t("description")}
              </p>
            </div>

            <div className="flex justify-center">
              <div className="bg-card border border-border p-6 rounded-2xl hover:border-brand/30 transition-colors w-full max-w-sm text-center">
                <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="text-brand-ink" size={20} />
                </div>
                <h3 className="font-semibold mb-1 text-foreground">{t("emailUs")}</h3>
                <p className="text-sm text-muted-foreground ltr-content" dir="ltr">support@traflinq.com</p>
              </div>
            </div>

            <div className="bg-card border border-border p-8 rounded-2xl">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">{t("form.name")}</label>
                        <Input name="name" placeholder={t("form.namePlaceholder")} className="bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-brand/50" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">{t("form.email")}</label>
                        <Input name="email" type="email" placeholder={t("form.emailPlaceholder")} className="bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-brand/50 ltr-content" dir="ltr" required />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">{t("form.subject")}</label>
                      <Input name="subject" placeholder={t("form.subjectPlaceholder")} className="bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-brand/50" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">{t("form.message")}</label>
                      <Textarea name="message" placeholder={t("form.messagePlaceholder")} className="bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-brand/50 min-h-[120px]" required />
                    </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-brand/90 text-foreground h-12 rounded-xl font-bold gap-2">
                    <Send size={18} className="rtl:rotate-180" /> {t("form.send")}
                  </Button>
                </form>
              ) : (
                <div className="text-center py-12 space-y-4 animate-in fade-in zoom-in duration-300">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand/20 text-brand-ink mb-4">
                    <CheckCircle2 size={32} />
                  </div>
                  <h2 className="text-2xl font-bold">{t("success.title")}</h2>
                  <p className="text-muted-foreground">{t("success.message")}</p>
                  <Button variant="ghost" onClick={() => setSubmitted(false)} className="text-brand-ink hover:text-brand-ink hover:bg-brand/5">
                    {t("success.sendAnother")}
                  </Button>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <HelpCircle className="text-brand-ink" size={28} />
              <h2 className="text-3xl font-bold">{t("faqTitle")}</h2>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-4">
              {FAQ_KEYS.map((key, index) => (
                <AccordionItem key={key} value={`item-${index}`} className="border border-border rounded-2xl bg-card px-6 overflow-hidden">
                  <AccordionTrigger className="text-start py-6 hover:text-brand-ink transition-colors text-base font-medium hover:no-underline text-foreground">
                    {t(`faqs.${key}.question`)}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                    {t(`faqs.${key}.answer`)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <div className="bg-brand/[0.04] border border-brand/20 p-8 rounded-2xl mt-12">
              <h3 className="text-xl font-bold mb-2 text-foreground">{t("stillNeedHelp.title")}</h3>
              <p className="text-muted-foreground mb-6">{t("stillNeedHelp.description")}</p>
              <Button variant="outline" className="border-brand/50 text-brand-ink hover:bg-primary hover:text-foreground rounded-xl" asChild>
                <a href="https://calendar.app.google/qeHQgMANfWNr77yz6" target="_blank" rel="noopener noreferrer">
                  {t("stillNeedHelp.scheduleCall")}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
      </div>
      <Footer />
    </div>
  )
}
