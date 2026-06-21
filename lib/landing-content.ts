export const HERO_POINTS = [
  { text: "Sin tarjeta de crédito", accent: true },
  { text: "Te avisamos cuando abramos nuevos cupos", accent: false },
  { text: "Prioridad para agencias en la lista", accent: false },
] as const

export const AUDIENCE_TAGS = ["Agentes freelance", "Agencias pequeñas", "Equipos con varios empleados"] as const

export const FEATURES = [
  {
    id: "clients",
    title: "Clientes centralizados",
    description:
      "Cartera comercial unificada con historial de propuestas, respuestas y operaciones vinculadas a cada viajero.",
  },
  {
    id: "proposals",
    title: "Propuestas guiadas",
    description:
      "Asistente de 4 pasos con borrador automático, ítems de vuelo, hotel y servicios, y vista previa antes de enviar.",
  },
  {
    id: "send",
    title: "Envío y seguimiento",
    description:
      "Propuestas por correo con PDF adjunto, respuesta online del cliente y comparativas cuando hay varias alternativas.",
  },
  {
    id: "templates",
    title: "Plantillas reutilizables",
    description:
      "Estandariza rutas frecuentes y paquetes recurrentes sin perder velocidad ni consistencia comercial.",
  },
  {
    id: "itinerary",
    title: "Itinerarios operativos",
    description:
      "Línea de tiempo con vuelos, hoteles, traslados y actividades. PDF, vista previa y publicación con un clic.",
  },
  {
    id: "team",
    title: "Equipo y marca",
    description:
      "Roles para administradores y agentes, logo de agencia, configuración regional y operativa adaptada a tu negocio.",
  },
] as const

export const WORKFLOW = [
  {
    step: "01",
    title: "Crea o selecciona el cliente",
    description: "Base comercial centralizada para todo el equipo.",
  },
  {
    step: "02",
    title: "Prepara la propuesta",
    description: "Asistente guiado, plantillas y revisión antes de guardar.",
  },
  {
    step: "03",
    title: "Envía y recibe respuesta",
    description: "Correo con PDF y seguimiento de aceptación online.",
  },
  {
    step: "04",
    title: "Construye el itinerario",
    description: "Eventos, documentos y notas listos para el viajero.",
  },
  {
    step: "05",
    title: "Publica el portal en vivo",
    description: "Enlace personalizado con clima, checklist y próximos eventos.",
  },
] as const

export const PORTAL_BULLETS = [
  "Saludo personalizado y referencia de reserva",
  "Línea de tiempo clara del viaje",
  "Checklist previo al viaje y calendario",
  "Menos consultas repetitivas por WhatsApp",
] as const

export const PLANS = [
  {
    name: "Demo",
    price: "Gratis",
    description: "Explora el producto en minutos con datos de ejemplo editables.",
    featured: false,
    bullets: [
      "Sin tarjeta de crédito",
      "Clientes, propuestas e itinerarios de muestra",
      "Ideal para conocer el flujo completo",
    ],
  },
  {
    name: "Starter",
    price: "Para agentes",
    description: "Operación real para profesionales independientes o equipos pequeños.",
    featured: true,
    badge: "Recomendado",
    bullets: [
      "Flujo comercial completo",
      "Portal del viajero y plantillas",
      "Límites mensuales según plan",
    ],
  },
  {
    name: "Agency / Pro",
    price: "Equipos",
    description: "Capacidad ampliada, varios agentes y soporte para agencias en crecimiento.",
    featured: false,
    bullets: [
      "Gestión de equipo e invitaciones",
      "Marca y configuración avanzada",
      "Onboarding y migración bajo demanda",
    ],
  },
] as const

export const WAITLIST_HIGHLIGHTS = [
  {
    title: "Sin tarjeta de crédito",
    description: "Regístrate en la lista sin pagar nada",
    accent: true,
  },
  {
    title: "Prioridad real",
    description: "Las agencias en lista entran primero",
    accent: false,
  },
  {
    title: "Te avisamos por correo",
    description: "Cuando abramos nuevos cupos",
    accent: false,
  },
] as const

export const WAITLIST_BENEFITS = [
  {
    title: "Sin tarjeta de crédito",
    tag: "Gratis",
    description: "Solo necesitas dejarnos tus datos de contacto.",
    spotlight: true,
  },
  {
    title: "Onboarding guiado",
    description: "Acompañamiento para los primeros equipos.",
    spotlight: false,
  },
  {
    title: "Acceso por invitación",
    description: "Te escribiremos personalmente cuando haya cupo.",
    spotlight: false,
  },
] as const
