import { STUDIO_SIGNATURE } from "@/lib/brand"

export const LEGAL_DOCUMENT_VERSION = "2026-06-21-beta"
export const LEGAL_LAST_UPDATED = "21 de junio de 2026"

export const LEGAL_PRIVACY_PATH = "/privacidad"
export const LEGAL_NOTICE_PATH = "/aviso-legal"

export function getLegalEntityName() {
  return process.env.NEXT_PUBLIC_LEGAL_ENTITY_NAME?.trim() || STUDIO_SIGNATURE
}

export function getLegalContactEmail() {
  return (
    process.env.NEXT_PUBLIC_LEGAL_CONTACT_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    "soporte@pulseautomations.es"
  )
}

export function getLegalJurisdiction() {
  return process.env.NEXT_PUBLIC_LEGAL_JURISDICTION?.trim() || "España"
}

export function getAppBaseUrl() {
  return process.env.NEXT_PUBLIC_APP_URL?.trim().replace(/\/$/, "") || ""
}

export function getAppPrivacyUrl() {
  const base = getAppBaseUrl()
  return base ? `${base}/legal/privacidad` : null
}

export function getAppTermsUrl() {
  const base = getAppBaseUrl()
  return base ? `${base}/legal/terminos` : null
}
