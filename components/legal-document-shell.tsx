import Link from "next/link"
import type { ReactNode } from "react"
import { LegalFooterLinks } from "@/components/legal-footer-links"
import { SiteFooter } from "@/components/site-footer"
import { TraviaLogo } from "@/components/travia-logo"
import { APP_NAME } from "@/lib/brand"
import { LEGAL_LAST_UPDATED } from "@/lib/legal"

type Props = {
  title: string
  children: ReactNode
}

export function LegalDocumentShell({ title, children }: Props) {
  return (
    <div className="landing legal-page">
      <header className="legal-page__header">
        <div className="landing-container legal-page__header-inner">
          <Link href="/" className="landing-header__brand" aria-label={`${APP_NAME} — inicio`}>
            <TraviaLogo size="sm" />
          </Link>
          <Link href="/#lista-espera" className="btn btn-brand btn-sm">
            Lista de espera
          </Link>
        </div>
      </header>

      <main className="legal-page__main landing-container">
        <div className="legal-page__intro">
          <p className="legal-page__meta">Documento legal · Última actualización: {LEGAL_LAST_UPDATED}</p>
          <h1>{title}</h1>
        </div>

        <article className="legal-prose">{children}</article>

        <div className="legal-page__footer-links">
          <LegalFooterLinks />
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
