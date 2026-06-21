import { FeatureIcon } from "@/components/feature-icon"
import { LandingHeader } from "@/components/landing-header"
import { LandingHeroVisual } from "@/components/landing-hero-visual"
import { LandingPortalPreview } from "@/components/landing-portal-preview"
import { SiteFooter } from "@/components/site-footer"
import { WaitlistSection } from "@/components/waitlist-section"
import {
  AUDIENCE_TAGS,
  FEATURES,
  HERO_POINTS,
  PLANS,
  PORTAL_BULLETS,
  WORKFLOW,
} from "@/lib/landing-content"

export function LandingPage() {
  return (
    <div className="landing">
      <LandingHeader />

      <main className="landing-main">
        <section className="landing-hero" id="inicio">
          <div className="landing-hero__bg" aria-hidden>
            <div className="landing-hero__blob landing-hero__blob--1" />
            <div className="landing-hero__blob landing-hero__blob--2" />
            <div className="landing-hero__grid" />
          </div>

          <div className="landing-container landing-hero__layout">
            <div className="landing-hero__copy">
              <div id="beta" className="beta-pill">
                <span className="beta-pill__dot" aria-hidden />
                Fase Beta
              </div>

              <span className="eyebrow">Para agencias y agentes de viajes</span>

              <h1>
                Propuestas, itinerarios y portal del cliente
                <span className="text-gradient"> en un solo lugar</span>
              </h1>

              <p className="landing-hero__lead">
                Travia centraliza la operación diaria de tu agencia: clientes, propuestas comerciales,
                envíos por correo, itinerarios en vivo y una experiencia moderna para el viajero.
              </p>

              <div className="landing-hero__actions">
                <a href="#lista-espera" className="btn btn-brand btn-lg">
                  Reservar mi cupo
                </a>
                <a href="#flujo" className="btn btn-outline btn-lg">
                  Ver cómo funciona
                </a>
              </div>

              <ul className="landing-hero__points">
                {HERO_POINTS.map(({ text, accent }) => (
                  <li key={text} className={accent ? "landing-hero__point--accent" : undefined}>
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            <LandingHeroVisual className="landing-hero__visual" />
          </div>
        </section>

        <section className="audience-strip">
          <div className="landing-container audience-strip__inner">
            <p>Más que generar PDFs: un sistema de trabajo para toda la agencia.</p>
            <div className="audience-strip__tags">
              {AUDIENCE_TAGS.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="landing-section" id="por-que">
          <div className="landing-container problem-grid">
            <div>
              <span className="eyebrow">El problema</span>
              <h2>Demasiadas herramientas, poca visibilidad del flujo completo</h2>
              <p className="section-copy">
                Hojas de cálculo, correos sueltos, documentos en carpetas y mensajes de WhatsApp con
                la misma pregunta una y otra vez. La operación se fragmenta y la experiencia del cliente
                pierde coherencia.
              </p>
            </div>
            <div className="solution-card">
              <span className="eyebrow eyebrow--light">La solución Travia</span>
              <h3>Una plataforma operativa de punta a punta</h3>
              <p>
                Desde el primer contacto con el cliente hasta el itinerario publicado en vivo. Todo el
                equipo trabaja en el mismo entorno, con plantillas, seguimiento comercial y una
                experiencia profesional para el viajero.
              </p>
            </div>
          </div>
        </section>

        <section className="landing-section landing-section--muted" id="funciones">
          <div className="landing-container">
            <div className="landing-section-heading landing-section-heading--left">
              <span className="eyebrow">Funciones</span>
              <h2>Todo lo que tu agencia necesita para operar con claridad</h2>
              <p>
                Módulos pensados para el día a día: menos fricción comercial, más control operativo y
                mejor percepción ante el cliente.
              </p>
            </div>

            <ul className="features-grid">
              {FEATURES.map(({ id, title, description }) => (
                <li key={id} className="feature-card">
                  <div className="feature-card__icon">
                    <FeatureIcon id={id} />
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="landing-section" id="flujo">
          <div className="landing-container">
            <div className="landing-section-heading landing-section-heading--left">
              <span className="eyebrow">Flujo de trabajo</span>
              <h2>Del primer contacto al viaje en marcha</h2>
              <p>
                El momento clave no es solo generar un PDF: es crear el cliente, enviar la propuesta y
                publicar el itinerario que el viajero consultará en vivo.
              </p>
            </div>

            <ol className="workflow-grid">
              {WORKFLOW.map(({ step, title, description }) => (
                <li key={step} className="workflow-card">
                  <span className="workflow-card__step">{step}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="landing-section portal-section" id="portal">
          <div className="landing-container portal-grid">
            <div className="portal-copy">
              <span className="eyebrow eyebrow--light">Portal del viajero</span>
              <h2>Una experiencia moderna que eleva tu agencia</h2>
              <p>
                Cuando publicas el itinerario, el cliente accede a un portal en vivo con su marca, el
                detalle del viaje, documentos compartidos, teléfonos de emergencia y el próximo evento
                destacado.
              </p>
              <ul className="portal-list">
                {PORTAL_BULLETS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <LandingPortalPreview />
          </div>
        </section>

        <section className="landing-section landing-section--muted" id="planes">
          <div className="landing-container">
            <div className="landing-section-heading">
              <span className="eyebrow">Planes</span>
              <h2>Empieza con demo, evalúa con prueba y escala con tu agencia</h2>
              <p>
                Travia se posiciona como plataforma operativa, no como simple generador de documentos.
                Elige el punto de entrada que mejor encaje con tu equipo.
              </p>
            </div>

            <div className="plans-grid">
              {PLANS.map((plan) => (
                <article
                  key={plan.name}
                  className={["plan-card", plan.featured && "plan-card--featured"].filter(Boolean).join(" ")}
                >
                  {"badge" in plan && plan.badge ? (
                    <span className="plan-card__badge">{plan.badge}</span>
                  ) : null}
                  <p className="plan-card__name">{plan.name}</p>
                  <p className="plan-card__price">{plan.price}</p>
                  <p className="plan-card__desc">{plan.description}</p>
                  <ul>
                    {plan.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <a
                    href="#lista-espera"
                    className={[
                      "btn btn-plan btn-block",
                      plan.featured ? "btn-plan--featured" : "btn-plan--default",
                    ].join(" ")}
                  >
                    <span>Únete a la lista</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </a>
                </article>
              ))}
            </div>

            <p className="plans-note">
              También disponible periodo de prueba limitado para evaluar con datos reales. Los precios
              finales y límites se confirman al activar tu espacio de trabajo.
            </p>
          </div>
        </section>

        <WaitlistSection />
      </main>

      <SiteFooter />
    </div>
  )
}
