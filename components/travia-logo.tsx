import { APP_NAME, TRAVIA_LOGO_SRC } from "@/lib/brand"

type Props = {
  size?: "sm" | "md"
  className?: string
}

const MARK_HEIGHT = {
  sm: 36,
  md: 44,
} as const

export function TraviaLogo({ size = "md", className }: Props) {
  const height = MARK_HEIGHT[size]
  const width = Math.round(height * (374 / 342))

  return (
    <div
      className={["brand-lockup", `brand-lockup--${size}`, className].filter(Boolean).join(" ")}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={TRAVIA_LOGO_SRC}
        alt=""
        width={width}
        height={height}
        className="brand-lockup__mark"
        decoding="async"
      />
      <span className={`brand-lockup__name brand-lockup__name--${size}`}>{APP_NAME}</span>
    </div>
  )
}
