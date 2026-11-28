"use client"

import type { ComponentProps, MouseEvent } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

/**
 * Link to the home page that always lands at the very top. On the home page itself it scrolls up
 * (smoothly, or instantly under reduced motion) and clears any #section from the URL; elsewhere it
 * navigates home. Used for the logo in the navbar and footer.
 */
export function HomeLink({ onClick, ...props }: Omit<ComponentProps<typeof Link>, "href">) {
  const pathname = usePathname()
  const basePath = pathname === "/sa" || pathname.startsWith("/sa/") ? "/sa" : ""
  const home = `${basePath}/`

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    const onHome = pathname === home || pathname === basePath
    if (e.defaultPrevented || !onHome) return
    e.preventDefault()
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })
    if (window.location.hash) window.history.replaceState(null, "", home + window.location.search)
  }

  return <Link href={home} onClick={handleClick} {...props} />
}
