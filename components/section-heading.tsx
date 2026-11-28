import type { ReactNode } from "react"
import FadeContent from "@/components/FadeContent"

type Props = {
  title: ReactNode
  description?: ReactNode
  align?: "center" | "start"
  className?: string
}

/** Shared section header: balanced semibold title and optional lede (no eyebrow above headings). */
export function SectionHeading({ title, description, align = "center", className = "" }: Props) {
  const centered = align === "center"
  return (
    <FadeContent className={`${centered ? "mx-auto text-center" : "text-start"} max-w-2xl ${className}`}>
      <h2 className="text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-pretty text-base leading-7 text-fg-secondary sm:text-lg sm:leading-8 ${centered ? "mx-auto" : ""} max-w-xl`}>
          {description}
        </p>
      ) : null}
    </FadeContent>
  )
}
