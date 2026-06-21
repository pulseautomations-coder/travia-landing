type Props = {
  className?: string
}

export function LandingHeroVisual({ className }: Props) {
  return (
    <div className={["hero-visual", className].filter(Boolean).join(" ")}>
      <div className="hero-visual__main mockup-card" aria-hidden>
        <div className="mockup-card__topbar">
          <span className="mockup-card__dot" />
          <span className="mockup-card__dot" />
          <span className="mockup-card__dot" />
          <span className="mockup-card__title">Panel de agencia</span>
        </div>
        <div className="mockup-card__body">
          <div className="mockup-card__stats">
            <div className="mockup-stat">
              <span className="mockup-stat__label">Propuestas activas</span>
              <strong>12</strong>
            </div>
            <div className="mockup-stat">
              <span className="mockup-stat__label">Itinerarios publicados</span>
              <strong>8</strong>
            </div>
          </div>
          <div className="mockup-flow">
            <div className="mockup-flow__step mockup-flow__step--done">
              <span>Cliente</span>
            </div>
            <span className="mockup-flow__arrow" aria-hidden>
              →
            </span>
            <div className="mockup-flow__step mockup-flow__step--done">
              <span>Propuesta</span>
            </div>
            <span className="mockup-flow__arrow" aria-hidden>
              →
            </span>
            <div className="mockup-flow__step mockup-flow__step--active">
              <span>Itinerario</span>
            </div>
          </div>
          <div className="mockup-quote">
            <p className="mockup-quote__dest">Roma · 7 noches</p>
            <p className="mockup-quote__meta">Enviada · Pendiente de respuesta</p>
          </div>
        </div>
      </div>

      <div className="hero-visual__portal mockup-card mockup-card--portal" aria-hidden>
        <p className="mockup-portal__label">Portal del viajero</p>
        <p className="mockup-portal__dest">Próximo evento</p>
        <p className="mockup-portal__event">Check-in hotel · 15:00</p>
        <span className="mockup-portal__badge">En vivo</span>
      </div>
    </div>
  )
}
