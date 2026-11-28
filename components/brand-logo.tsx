import Image from "next/image"

/**
 * The Traflinq wordmark for the current theme: dark-text logo in light, light-text logo in dark.
 * Both render and CSS shows one, so there is no theme flash or hydration mismatch.
 */
export function BrandLogo({ alt, className = "", priority = false }: { alt: string; className?: string; priority?: boolean }) {
  return (
    <>
      <Image
        src="/traflinq_light_no_tagline-Photoroom.png"
        alt={alt}
        width={180}
        height={46}
        className={`w-auto dark:hidden ${className}`}
        style={{ width: "auto" }}
        priority={priority}
      />
      <Image
        src="/traflinq_dark_no_tagline-Photoroom.png"
        alt={alt}
        width={180}
        height={46}
        className={`hidden w-auto dark:block ${className}`}
        style={{ width: "auto" }}
        priority={priority}
      />
    </>
  )
}
