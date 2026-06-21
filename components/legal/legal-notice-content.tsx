import Link from "next/link"
import { APP_NAME } from "@/lib/brand"
import {
  getLegalContactEmail,
  getLegalEntityName,
  getLegalJurisdiction,
  LEGAL_DOCUMENT_VERSION,
  LEGAL_PRIVACY_PATH,
} from "@/lib/legal"

export function LegalNoticeContent() {
  const entity = getLegalEntityName()
  const contact = getLegalContactEmail()
  const jurisdiction = getLegalJurisdiction()

  return (
    <>
      <section>
        <p>
          En cumplimiento de la normativa aplicable en materia de servicios de la sociedad de la
          información, se facilita la siguiente información sobre el titular de este sitio web.
        </p>
      </section>

      <section>
        <h2>1. Titular</h2>
        <p>
          <strong>{entity}</strong>
          <br />
          Actividad: desarrollo y comercialización de software ({APP_NAME}) para agencias de viajes.
          <br />
          Email de contacto:{" "}
          <a href={`mailto:${contact}`} className="legal-link">
            {contact}
          </a>
          <br />
          País / jurisdicción de referencia: {jurisdiction}
        </p>
      </section>

      <section>
        <h2>2. Objeto del sitio</h2>
        <p>
          Este sitio web tiene carácter informativo y comercial. Presenta {APP_NAME}, permite
          solicitar acceso a la fase beta mediante lista de espera y facilita medios de contacto con
          el titular.
        </p>
        <p className="legal-callout">
          {APP_NAME} no vende servicios turísticos ni actúa como agencia de viajes. Es una
          herramienta de software para profesionales del sector.
        </p>
      </section>

      <section>
        <h2>3. Condiciones de uso del sitio</h2>
        <ul>
          <li>El acceso al sitio es gratuito salvo el coste de conexión a internet del usuario.</li>
          <li>
            El usuario se compromete a hacer un uso lícito del sitio y de los formularios, sin
            introducir datos falsos ni realizar actividades que puedan dañar el servicio.
          </li>
          <li>
            Los contenidos (textos, diseño, marca) están protegidos por la legislación de propiedad
            intelectual. No se autoriza su reproducción sin permiso expreso.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Lista de espera y fase beta</h2>
        <p>
          La inscripción en la lista de espera no garantiza acceso inmediato ni la disponibilidad
          permanente de funcionalidades. El producto se ofrece en fase beta «tal cual», sin
          compromiso de continuidad, y puede cambiar sin previo aviso.
        </p>
      </section>

      <section>
        <h2>5. Enlaces externos</h2>
        <p>
          Este sitio puede enlazar a la aplicación web de {APP_NAME} u otros recursos de terceros.
          No somos responsables del contenido o las políticas de privacidad de sitios ajenos.
        </p>
      </section>

      <section>
        <h2>6. Protección de datos</h2>
        <p>
          El tratamiento de datos personales recogidos en este sitio se describe en la{" "}
          <Link href={LEGAL_PRIVACY_PATH} className="legal-link">
            Política de privacidad
          </Link>
          .
        </p>
      </section>

      <section>
        <h2>7. Legislación aplicable</h2>
        <p>
          Las relaciones derivadas del uso de este sitio se interpretan conforme a la ley de{" "}
          {jurisdiction}, sin perjuicio de normas imperativas que pudieran ser de aplicación al
          usuario.
        </p>
        <p className="legal-version">Versión del documento: {LEGAL_DOCUMENT_VERSION}</p>
      </section>
    </>
  )
}
