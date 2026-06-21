import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import { APP_DESCRIPTION, APP_NAME, APP_TAGLINE } from "@/lib/brand"
import "./globals.css"

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: APP_NAME,
  description: APP_DESCRIPTION,
  applicationName: APP_NAME,
  keywords: [
    "software para agencias de viajes",
    "plataforma para agentes de viajes",
    "propuestas de viaje",
    "itinerarios en vivo",
    "portal del viajero",
  ],
  openGraph: {
    title: `${APP_NAME} — ${APP_TAGLINE}`,
    description: APP_DESCRIPTION,
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={plusJakartaSans.variable}>
      <body>{children}</body>
    </html>
  )
}
