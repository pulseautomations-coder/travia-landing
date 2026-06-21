import Link from "next/link"
import { STUDIO_SIGNATURE } from "@/lib/brand"
import { LEGAL_NOTICE_PATH, LEGAL_PRIVACY_PATH } from "@/lib/legal"

type Props = {
  className?: string
}

export function LegalFooterLinks({ className = "" }: Props) {
  return (
    <nav
      className={["legal-footer-links", className].filter(Boolean).join(" ")}
      aria-label="Enlaces legales"
    >
      <span className="legal-footer-links__studio">{STUDIO_SIGNATURE}</span>
      <span className="legal-footer-links__sep" aria-hidden>
        ·
      </span>
      <Link href={LEGAL_PRIVACY_PATH}>Privacidad</Link>
      <span className="legal-footer-links__sep" aria-hidden>
        ·
      </span>
      <Link href={LEGAL_NOTICE_PATH}>Aviso legal</Link>
    </nav>
  )
}
