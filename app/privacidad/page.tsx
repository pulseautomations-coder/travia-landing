import type { Metadata } from "next"
import { LegalDocumentShell } from "@/components/legal-document-shell"
import { PrivacyContent } from "@/components/legal/privacy-content"
import { APP_NAME } from "@/lib/brand"

export const metadata: Metadata = {
  title: `Política de privacidad · ${APP_NAME}`,
  description: `Política de privacidad del sitio web y la lista de espera de ${APP_NAME}.`,
}

export default function PrivacyPage() {
  return (
    <LegalDocumentShell title="Política de privacidad">
      <PrivacyContent />
    </LegalDocumentShell>
  )
}
