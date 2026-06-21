import Link from "next/link"
import { APP_NAME } from "@/lib/brand"
import {
  getAppPrivacyUrl,
  getAppTermsUrl,
  getLegalContactEmail,
  getLegalEntityName,
  getLegalJurisdiction,
  LEGAL_DOCUMENT_VERSION,
  LEGAL_NOTICE_PATH,
  LEGAL_PRIVACY_PATH,
} from "@/lib/legal"

export function PrivacyContent() {
  const entity = getLegalEntityName()
  const contact = getLegalContactEmail()
  const jurisdiction = getLegalJurisdiction()
  const appPrivacyUrl = getAppPrivacyUrl()
  const appTermsUrl = getAppTermsUrl()

  return (
    <>
      <section>
        <p>
          Esta Política de privacidad explica cómo {entity} («nosotros») trata los datos personales
          recogidos a través del sitio web de {APP_NAME} y del formulario de lista de espera para la
          fase beta.
        </p>
        <p className="legal-callout">
          {APP_NAME} está en fase beta. El acceso al producto se habilita de forma gradual; este
          sitio sirve para informarte y gestionar solicitudes de interés.
        </p>
      </section>

      <section>
        <h2>1. Responsable del tratamiento</h2>
        <p>
          <strong>{entity}</strong>
          <br />
          Email:{" "}
          <a href={`mailto:${contact}`} className="legal-link">
            {contact}
          </a>
          <br />
          Jurisdicción de referencia: {jurisdiction}
        </p>
        <p>
          Más información en el{" "}
          <Link href={LEGAL_NOTICE_PATH} className="legal-link">
            Aviso legal
          </Link>
          .
        </p>
      </section>

      <section>
        <h2>2. Datos que recogemos en este sitio</h2>
        <h3>2.1. Lista de espera</h3>
        <p>Si envías el formulario, podemos tratar:</p>
        <ul>
          <li>Nombre y correo electrónico (obligatorios)</li>
          <li>Nombre de la agencia y tamaño del equipo (opcionales)</li>
          <li>
            Datos técnicos mínimos: fecha de registro, hash de dirección IP y fragmento de
            user-agent del navegador (para seguridad y prevención de abuso)
          </li>
        </ul>
        <h3>2.2. Navegación</h3>
        <p>
          No usamos cookies de analítica o publicidad en este sitio. El servidor de alojamiento
          puede registrar datos técnicos habituales de acceso (IP, fecha, URL solicitada) en sus
          logs.
        </p>
      </section>

      <section>
        <h2>3. Finalidad y base legal</h2>
        <ul>
          <li>
            <strong>Gestionar la lista de espera</strong> y contactarte sobre el acceso a la beta de{" "}
            {APP_NAME} (consentimiento al enviar el formulario).
          </li>
          <li>
            <strong>Seguridad</strong> del formulario y prevención de spam (interés legítimo).
          </li>
          <li>
            <strong>Atender consultas</strong> que nos envíes por correo (interés legítimo o medidas
            precontractuales).
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Conservación</h2>
        <p>
          Conservamos los datos de la lista de espera mientras mantengas interés en la beta, hasta
          que solicites la baja o finalicemos el programa. Transcurrido ese plazo, los eliminaremos o
          anonimizaremos salvo obligación legal.
        </p>
      </section>

      <section>
        <h2>5. Destinatarios y encargados</h2>
        <p>
          Podemos apoyarnos en proveedores que nos prestan servicios de alojamiento web, correo
          electrónico y operación técnica. Solo les facilitamos los datos estrictamente necesarios
          para prestar esos servicios y con las garantías razonables para la fase beta.
        </p>
        <p>No vendemos tus datos personales.</p>
      </section>

      <section>
        <h2>6. Tus derechos</h2>
        <p>
          Puedes ejercer los derechos de acceso, rectificación, supresión, limitación, oposición y
          portabilidad escribiendo a{" "}
          <a href={`mailto:${contact}`} className="legal-link">
            {contact}
          </a>
          . También puedes reclamar ante la autoridad de protección de datos de tu país.
        </p>
        <p>
          Para darte de baja de la lista de espera, responde a cualquier correo nuestro o escríbenos
          indicando tu email de registro.
        </p>
      </section>

      <section>
        <h2>7. Uso del producto Travia</h2>
        <p>
          Si más adelante creas una cuenta en la plataforma {APP_NAME}, el tratamiento de datos
          vinculado al uso del software se rige por documentos específicos del producto:
        </p>
        <ul>
          {appPrivacyUrl ? (
            <li>
              <a href={appPrivacyUrl} className="legal-link" target="_blank" rel="noopener noreferrer">
                Política de privacidad del producto
              </a>
            </li>
          ) : (
            <li>Política de privacidad del producto (disponible al registrarte en la app)</li>
          )}
          {appTermsUrl ? (
            <li>
              <a href={appTermsUrl} className="legal-link" target="_blank" rel="noopener noreferrer">
                Términos de uso (beta) del producto
              </a>
            </li>
          ) : (
            <li>Términos de uso (beta) del producto (disponibles al registrarte en la app)</li>
          )}
        </ul>
      </section>

      <section>
        <h2>8. Cambios</h2>
        <p>
          Podemos actualizar esta política. Publicaremos la versión vigente en{" "}
          <Link href={LEGAL_PRIVACY_PATH} className="legal-link">
            {LEGAL_PRIVACY_PATH}
          </Link>
          . Si los cambios son relevantes, lo comunicaremos por medios razonables.
        </p>
        <p className="legal-version">Versión del documento: {LEGAL_DOCUMENT_VERSION}</p>
      </section>
    </>
  )
}
