"use client"

import { FormEvent, useEffect, useState } from "react"
import { WaitlistPrivacyField } from "@/components/waitlist-privacy-field"
import {
  WAITLIST_BENEFITS,
  WAITLIST_HIGHLIGHTS,
} from "@/lib/landing-content"
import {
  getWaitlistBaseCount,
  getWaitlistEndpoint,
  getWaitlistStatsEndpoint,
} from "@/lib/waitlist-config"

function agencyWord(count: number) {
  return count === 1 ? "agencia" : "agencias"
}

export function WaitlistSection() {
  const [count, setCount] = useState(getWaitlistBaseCount())
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [agency, setAgency] = useState("")
  const [teamSize, setTeamSize] = useState("")
  const [website, setWebsite] = useState("")
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [successEmail, setSuccessEmail] = useState("")

  useEffect(() => {
    void fetch(getWaitlistStatsEndpoint(), {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then((result) => {
        if (result.ok && typeof result.data?.count === "number") {
          setCount(result.data.count)
        }
      })
      .catch(() => {})
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")

    const trimmedName = name.trim()
    const trimmedEmail = email.trim().toLowerCase()

    if (!trimmedName || !trimmedEmail) {
      setError("Nombre y correo son obligatorios.")
      return
    }

    if (!acceptedPrivacy) {
      setError("Debes aceptar la Política de privacidad para continuar.")
      return
    }

    setLoading(true)

    try {
      const response = await fetch(getWaitlistEndpoint(), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          agency: agency.trim(),
          team_size: teamSize,
          website,
          accepted_privacy: true,
        }),
      })

      const data = (await response.json().catch(() => null)) as {
        error?: string
        count?: number
      } | null

      if (!response.ok) {
        setError(data?.error || "No pudimos registrar tu solicitud. Inténtalo de nuevo.")
        return
      }

      if (typeof data?.count === "number") {
        setCount(data.count)
      } else {
        setCount((prev) => prev + 1)
      }

      setSuccessEmail(trimmedEmail)
      setSuccess(true)
    } catch {
      setError("Error de conexión. Comprueba tu red e inténtalo de nuevo.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="waitlist-section" id="lista-espera">
      <div className="waitlist-section__bg" aria-hidden>
        <div className="waitlist-section__blob waitlist-section__blob--1" />
        <div className="waitlist-section__blob waitlist-section__blob--2" />
      </div>

      <div className="landing-container waitlist-section__container">
        <div className="landing-section-heading">
          <span className="eyebrow">Acceso anticipado</span>
          <h2>
            Únete a la lista de espera
            <span className="text-gradient"> de Travia</span>
          </h2>
          <p>
            Travia se abre de forma gradual. El acceso está limitado a invitación: déjanos tus
            datos y te avisaremos cuando haya cupo para tu agencia.
          </p>

          <div className="waitlist-proof">
            <span className="waitlist-proof__pulse" aria-hidden />
            <p>
              Ya hay <strong>{count}</strong> {agencyWord(count)} en la lista de espera
            </p>
          </div>
        </div>

        <div className="waitlist-highlights">
          {WAITLIST_HIGHLIGHTS.map(({ title, description, accent }) => (
            <article
              key={title}
              className={["waitlist-highlight", accent && "waitlist-highlight--accent"]
                .filter(Boolean)
                .join(" ")}
            >
              <div>
                <strong>{title}</strong>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="waitlist-shell">
          <aside className="waitlist-aside">
            <span className="waitlist-aside__badge">Cupos limitados</span>
            <h3>Tu agencia, en la primera ola de acceso</h3>
            <p>
              Reserva tu cupo ahora. Cuando ampliemos el acceso, contactaremos primero a las
              agencias registradas en la lista.
            </p>
            <ul className="waitlist-benefits">
              {WAITLIST_BENEFITS.map((benefit) => (
                <li
                  key={benefit.title}
                  className={["waitlist-benefit", benefit.spotlight && "waitlist-benefit--spotlight"]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <span className="waitlist-benefit__check" aria-hidden>
                    ✓
                  </span>
                  <div>
                    <strong>
                      {benefit.title}
                      {"tag" in benefit && benefit.tag ? (
                        <span className="waitlist-benefit__tag">{benefit.tag}</span>
                      ) : null}
                    </strong>
                    <p>{benefit.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          <div className="waitlist-form-panel">
            {success ? (
              <div className="waitlist-success">
                <div className="waitlist-success__icon" aria-hidden>
                  ✓
                </div>
                <h3>¡Estás en la lista!</h3>
                <p>
                  Hemos registrado tu solicitud. Te escribiremos a <strong>{successEmail}</strong>{" "}
                  cuando abramos nuevos cupos.
                </p>
              </div>
            ) : (
              <>
                <div className="waitlist-form-panel__header">
                  <p className="eyebrow">Formulario de registro</p>
                  <h3>Solicita tu cupo</h3>
                  <p>Completa los campos y confirma tu interés en unos segundos.</p>
                </div>

                <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="waitlist-name">Nombre</label>
                      <input
                        id="waitlist-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        maxLength={120}
                        placeholder="Tu nombre"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="waitlist-email">Correo electrónico</label>
                      <input
                        id="waitlist-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={160}
                        placeholder="tu@agencia.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-field">
                      <label htmlFor="waitlist-agency">
                        Agencia <span className="label-optional">(opcional)</span>
                      </label>
                      <input
                        id="waitlist-agency"
                        name="agency"
                        type="text"
                        autoComplete="organization"
                        maxLength={160}
                        placeholder="Nombre de tu agencia"
                        value={agency}
                        onChange={(e) => setAgency(e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="waitlist-team">
                        Tamaño del equipo <span className="label-optional">(opcional)</span>
                      </label>
                      <select
                        id="waitlist-team"
                        name="team_size"
                        value={teamSize}
                        onChange={(e) => setTeamSize(e.target.value)}
                      >
                        <option value="">Selecciona una opción</option>
                        <option value="1">Solo yo</option>
                        <option value="2-5">2–5 personas</option>
                        <option value="6-15">6–15 personas</option>
                        <option value="16+">16 o más</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-honeypot" aria-hidden>
                    <label htmlFor="waitlist-website">Sitio web</label>
                    <input
                      id="waitlist-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  {error ? (
                    <p className="form-message form-message--error" role="alert">
                      {error}
                    </p>
                  ) : null}

                  <p className="form-trust">Sin tarjeta de crédito · Sin compromiso · Fase beta</p>

                  <WaitlistPrivacyField
                    checked={acceptedPrivacy}
                    onCheckedChange={setAcceptedPrivacy}
                  />

                  <button
                    type="submit"
                    className="btn btn-brand btn-lg btn-block"
                    disabled={loading || !acceptedPrivacy}
                  >
                    {loading ? "Enviando…" : "Reservar mi cupo"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
