import type { ReactNode } from "react"
import FadeContent from "@/components/FadeContent"

type Props = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: "center" | "start"
  className?: string
}

/** Shared section header: neutral eyebrow, balanced semibold title, optional lede. */
export function SectionHeading({ eyebrow, title, description, align = "center", className = "" }: Props) {
  const centered = align === "center"
  return (
    <FadeContent className={`${centered ? "mx-auto text-center" : "text-start"} max-w-2xl ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-5 text-balance text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-pretty text-base leading-7 text-white/65 sm:text-lg sm:leading-8 ${centered ? "mx-auto" : ""} max-w-xl`}>
          {description}
        </p>
      ) : null}
    </FadeContent>
  )
}
