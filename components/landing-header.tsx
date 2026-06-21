"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { TraviaLogo } from "@/components/travia-logo"
import { APP_NAME } from "@/lib/brand"

const NAV_LINKS = [
  { href: "#funciones", label: "Funciones" },
  { href: "#flujo", label: "Cómo funciona" },
  { href: "#portal", label: "Portal del viajero" },
  { href: "#planes", label: "Planes" },
] as const

export function LandingHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [navOpen, setNavOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  function closeNav() {
    setNavOpen(false)
  }

  return (
    <header className={["landing-header", scrolled && "landing-header--scrolled"].filter(Boolean).join(" ")}>
      <div className="landing-container landing-header__inner">
        <Link href="/" className="landing-header__brand" aria-label={`${APP_NAME} — inicio`}>
          <TraviaLogo size="sm" />
        </Link>

        <button
          type="button"
          className="landing-header__toggle"
          aria-expanded={navOpen}
          aria-controls="landing-nav"
          aria-label={navOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setNavOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="landing-nav"
          className={["landing-header__nav", navOpen && "landing-header__nav--open"]
            .filter(Boolean)
            .join(" ")}
          aria-label="Principal"
        >
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} onClick={closeNav}>
              {label}
            </a>
          ))}
          <a href="#lista-espera" className="btn btn-brand btn-sm landing-header__cta-mobile" onClick={closeNav}>
            Lista de espera
          </a>
        </nav>

        <div className="landing-header__actions">
          <a href="#lista-espera" className="btn btn-brand btn-sm">
            Lista de espera
          </a>
        </div>
      </div>
    </header>
  )
}
