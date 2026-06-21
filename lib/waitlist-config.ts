export function getWaitlistEndpoint(): string {
  return process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT?.trim() || "/api/waitlist.php"
}

export function getWaitlistStatsEndpoint(): string {
  return process.env.NEXT_PUBLIC_WAITLIST_STATS_ENDPOINT?.trim() || "/api/stats.php"
}

export function getWaitlistBaseCount(): number {
  const raw = process.env.NEXT_PUBLIC_WAITLIST_BASE_COUNT?.trim() || "9"
  const parsed = parseInt(raw, 10)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : 9
}

export function getContactEmail(): string {
  return process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "info@pulseautomations.es"
}
