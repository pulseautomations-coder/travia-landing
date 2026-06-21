import { TRAVIA_LOGO_SRC } from "@/lib/brand"

export function LandingPortalPreview() {
  return (
    <div className="portal-preview" aria-hidden>
      <div className="phone-frame">
        <div className="phone-frame__screen">
          <div className="phone-frame__header">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={TRAVIA_LOGO_SRC}
              alt=""
              width={28}
              height={26}
              className="phone-frame__logo"
              decoding="async"
            />
            <span>Tu agencia de viajes</span>
          </div>
          <p className="phone-frame__greeting">Hola, María</p>
          <p className="phone-frame__trip">Tu viaje a Roma</p>
          <div className="phone-frame__weather">22°C · Soleado</div>
          <div className="phone-frame__next">
            <span>Próximo</span>
            <strong>Traslado al aeropuerto · 08:30</strong>
          </div>
          <div className="phone-frame__docs">
            <span>e-ticket.pdf</span>
            <span>voucher-hotel.pdf</span>
          </div>
        </div>
      </div>
    </div>
  )
}
