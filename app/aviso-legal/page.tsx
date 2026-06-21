import type { Metadata } from "next"
import { LegalDocumentShell } from "@/components/legal-document-shell"
import { LegalNoticeContent } from "@/components/legal/legal-notice-content"
import { APP_NAME } from "@/lib/brand"

export const metadata: Metadata = {
  title: `Aviso legal · ${APP_NAME}`,
  description: `Aviso legal del sitio web de ${APP_NAME}.`,
}

export default function LegalNoticePage() {
  return (
    <LegalDocumentShell title="Aviso legal">
      <LegalNoticeContent />
    </LegalDocumentShell>
  )
}
