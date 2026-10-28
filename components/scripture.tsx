import type React from "react"

/**
 * Pull quote for Scripture. `tone` picks the palette for the section it sits in;
 * the centered variant drops the rule, since a left border reads as off-axis in
 * a centered block.
 */
export function Scripture({
  reference,
  tone = "onLight",
  align = "left",
  className = "",
  children,
}: {
  reference: string
  tone?: "onLight" | "onDark"
  align?: "left" | "center"
  className?: string
  children: React.ReactNode
}) {
  const dark = tone === "onDark"
  const centered = align === "center"

  return (
    <figure
      className={[
        centered ? "text-center" : "border-l-2 pl-5 sm:pl-6",
        centered ? "" : dark ? "border-[#F5F3EE]/40" : "border-[#629E82]",
        className,
      ].join(" ")}
    >
      <blockquote
        className={`font-serif text-xl md:text-2xl leading-relaxed ${dark ? "text-[#F5F3EE]/90" : "text-[#2C4061]/85"}`}
      >
        &ldquo;{children}&rdquo;
      </blockquote>
      <figcaption
        className={`mt-3 text-xs font-semibold uppercase tracking-[0.2em] ${
          dark ? "text-[#F5F3EE]/60" : "text-[#3F7660]"
        }`}
      >
        {reference}
      </figcaption>
    </figure>
  )
}
