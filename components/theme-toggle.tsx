"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { useTranslations } from "next-intl"
import { Moon, Sun } from "@/components/icons"

const subscribe = () => () => {}

/**
 * Round theme switch (same look as the Traflinq web app's top bar). Dark is the default; the choice
 * is saved per browser. Icons swap with CSS so the server render never mismatches.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const t = useTranslations("common.misc")
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(subscribe, () => true, () => false)
  const isDark = !mounted || resolvedTheme !== "light"
  const label = isDark ? t("switchToLight") : t("switchToDark")

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className={`focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-card text-fg-secondary shadow-[var(--shadow-card)] transition-colors hover:bg-subtle hover:text-foreground ${className}`}
    >
      <Sun className="hidden h-[18px] w-[18px] dark:block" aria-hidden="true" />
      <Moon className="h-[18px] w-[18px] dark:hidden" aria-hidden="true" />
    </button>
  )
}
