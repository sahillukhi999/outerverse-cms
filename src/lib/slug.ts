/** "UI/UX & Graphic Design" → "ui-ux-graphic-design". Used for /services#anchor links, so the ring and the Services page always agree. */
export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, ' ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
