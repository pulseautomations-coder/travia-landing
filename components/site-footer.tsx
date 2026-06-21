import Link from "next/link"
import { LegalFooterLinks } from "@/components/legal-footer-links"
import { TraviaLogo } from "@/components/travia-logo"
import { APP_NAME } from "@/lib/brand"
import { getContactEmail } from "@/lib/waitlist-config"

export function SiteFooter() {
  const contactEmail = getContactEmail()
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="landing-container site-footer__inner">
        <div className="site-footer__brand">
          <TraviaLogo size="sm" />
          <div>
            <strong>{APP_NAME}</strong>
            <p>Plataforma operativa para agencias de viajes</p>
          </div>
        </div>
        <nav className="site-footer__nav" aria-label="Pie de página">
          <Link href="/#funciones">Funciones</Link>
          <Link href="/#flujo">Flujo</Link>
          <Link href="/#portal">Portal</Link>
          <Link href="/#planes">Planes</Link>
          <Link href="/#lista-espera">Lista de espera</Link>
          <a href={`mailto:${contactEmail}`}>Contacto</a>
        </nav>
        <LegalFooterLinks />
      </div>
      <p className="site-footer__copy landing-container">
        © {year} {APP_NAME}. Todos los derechos reservados.
      </p>
    </footer>
  )
}
