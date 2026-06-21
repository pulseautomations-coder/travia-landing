"use client"

import Link from "next/link"
import { LEGAL_PRIVACY_PATH } from "@/lib/legal"

type Props = {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

export function WaitlistPrivacyField({ checked, onCheckedChange }: Props) {
  return (
    <label className="form-consent" htmlFor="waitlist-privacy">
      <input
        id="waitlist-privacy"
        type="checkbox"
        checked={checked}
        onChange={(event) => onCheckedChange(event.target.checked)}
        required
      />
      <span>
        He leído y acepto la{" "}
        <Link href={LEGAL_PRIVACY_PATH} target="_blank" className="form-consent__link">
          Política de privacidad
        </Link>
        . Autorizo que me contacten sobre el acceso a la beta de Travia.
      </span>
    </label>
  )
}
