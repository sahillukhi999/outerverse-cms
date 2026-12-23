/** Time-zone cities browsers still report under an old name, or that would read oddly on their own. */
const PLACES: Record<string, string> = {
  'Asia/Calcutta': 'India',
  'Asia/Kolkata': 'India',
  'Asia/Katmandu': 'Kathmandu',
  'Asia/Saigon': 'Ho Chi Minh City',
  'Asia/Rangoon': 'Yangon',
  'Europe/Kiev': 'Kyiv',
}
/** Short names such as EST, AEDT or IST are only known to the locales that use them, so ask each in turn. */
const LOCALES = ['en-US', 'en-IN', 'en-AU', 'en-GB', 'en-NZ', 'en-ZA', 'en-CA']

const cache = new Map<string, Intl.DateTimeFormat>()
const format = (locale: string, options: Intl.DateTimeFormatOptions) => {
  const key = locale + JSON.stringify(options)
  let f = cache.get(key)
  if (!f) cache.set(key, (f = new Intl.DateTimeFormat(locale, options)))
  return f
}

export type LocalTime = { time: string; zone: string; place: string }

/** Clock time, short zone name and place for a time zone (the visitor's own by default). */
export function localTime(timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone, now = new Date()): LocalTime {
  const time = format('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now)
  const names = LOCALES.map((l) => format(l, { timeZone, timeZoneName: 'short' }).formatToParts(now).find((p) => p.type === 'timeZoneName')?.value || '')
  const zone = names.find((n) => n && !/^(GMT|UTC)[+-]/.test(n)) || names[0]
  // "America/Argentina/Buenos_Aires" → "Buenos Aires"; zones without a city, like "UTC" or "Etc/GMT+5", have no place.
  const city = timeZone && timeZone.includes('/') && !timeZone.startsWith('Etc/') ? timeZone.split('/').pop()!.replace(/_/g, ' ') : ''
  return { time, zone, place: PLACES[timeZone] || city }
}
