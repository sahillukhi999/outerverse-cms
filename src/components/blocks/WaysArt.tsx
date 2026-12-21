/** Animated bold minimal geometric SVG marks tailored to each WaysToWork card name. */
export function WaysArt({ slug }: { slug: string }) {
  const renderMark = () => {
    switch (slug) {
      case 'tech-partner':
        /* Interlocking rings + pulsing central orange nexus node */
        return (
          <>
            <path
              className="wa-link-l"
              d="M36 14C20.536 14 8 26.536 8 42C8 57.464 20.536 70 36 70C46.012 70 54.8 64.74 59.75 56.82L49.4 50.35C46.6 54.82 41.64 57.8 36 57.8C27.274 57.8 20.2 50.726 20.2 42C20.2 33.274 27.274 26.2 36 26.2C41.64 26.2 46.6 29.18 49.4 33.65L59.75 27.18C54.8 19.26 46.012 14 36 14Z"
              fill="currentColor"
            />
            <path
              className="wa-link-r"
              d="M74 14C63.988 14 55.2 19.26 50.25 27.18L60.6 33.65C63.4 29.18 68.36 26.2 74 26.2C82.726 26.2 89.8 33.274 89.8 42C89.8 50.726 82.726 57.8 74 57.8C68.36 57.8 63.4 54.82 60.6 50.35L50.25 56.82C55.2 64.74 63.988 70 74 70C89.464 70 102 57.464 102 42C102 26.536 89.464 14 74 14Z"
              fill="currentColor"
              opacity="0.92"
            />
            <circle className="wa-pulse" cx="55" cy="42" r="7.5" fill="var(--ww-accent, #F26004)" />
          </>
        )

      case 'fixed-scope-project':
        /* Waving launch flag on a milestone track with pulsing end marker */
        return (
          <>
            <rect x="6" y="14" width="12" height="58" rx="4" fill="currentColor" />
            <path className="wa-flag" d="M18 16H78L64 31L78 46H18V16Z" fill="currentColor" />
            <rect x="6" y="66" width="84" height="8" rx="4" fill="currentColor" opacity="0.38" />
            <circle className="wa-dot" cx="94" cy="70" r="6" fill="var(--ww-accent, currentColor)" />
          </>
        )

      case 'dedicated-team':
        /* Three-person squad with gentle staggered rhythm */
        return (
          <>
            <g className="wa-peer-l">
              <circle cx="23" cy="28" r="10.5" fill="currentColor" opacity="0.72" />
              <path d="M5 70C5 56.745 13.059 46 23 46C32.941 46 41 56.745 41 70H5Z" fill="currentColor" opacity="0.72" />
            </g>
            <g className="wa-peer-r">
              <circle cx="87" cy="28" r="10.5" fill="currentColor" opacity="0.72" />
              <path d="M69 70C69 56.745 77.059 46 87 46C96.941 46 105 56.745 105 70H69Z" fill="currentColor" opacity="0.72" />
            </g>
            <g className="wa-lead">
              <circle cx="55" cy="22" r="12.5" fill="var(--ww-accent, #F26004)" />
              <path d="M31 70C31 53.984 41.745 41 55 41C68.255 41 79 53.984 79 70H31Z" fill="currentColor" />
            </g>
          </>
        )

      case 'white-label-partner':
        /* Layered brand-label card gently gliding over the backing engine */
        return (
          <>
            <rect className="wa-back" x="8" y="28" width="66" height="46" rx="10" fill="currentColor" opacity="0.28" />
            <g className="wa-front">
              <rect x="26" y="10" width="68" height="48" rx="10" fill="currentColor" />
              <circle className="wa-pulse" cx="44" cy="28" r="6" fill="var(--ww-accent, #F26004)" />
              <rect x="56" y="24" width="24" height="8" rx="4" fill="var(--ww-cut, #FFE6D6)" />
              <rect x="38" y="40" width="42" height="6" rx="3" fill="var(--ww-cut, #FFE6D6)" opacity="0.85" />
            </g>
          </>
        )

      case 'support-maintenance':
        /* Shield with live animated ECG monitoring pulse */
        return (
          <>
            <path
              d="M46 6L10 20V42C10 61.5 25.4 76.2 46 82C66.6 76.2 82 61.5 82 42V20L46 6Z"
              fill="currentColor"
            />
            <polyline
              className="wa-ecg-track"
              points="21,44 33,44 39,30 48,57 55,39 60,44 71,44"
              fill="none"
              stroke="var(--ww-accent, #F26004)"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.26"
            />
            <polyline
              className="wa-ecg"
              points="21,44 33,44 39,30 48,57 55,39 60,44 71,44"
              fill="none"
              stroke="var(--ww-accent, #F26004)"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )

      default:
        /* Gently pulsing 4-point spark fallback for newly added CMS items */
        return (
          <path
            className="wa-spark"
            d="M44 6C46.5 26.5 59.5 39.5 80 42C59.5 44.5 46.5 57.5 44 78C41.5 57.5 28.5 44.5 8 42C28.5 39.5 41.5 26.5 44 6Z"
            fill="currentColor"
          />
        )
    }
  }

  const viewBox =
    slug === 'tech-partner' || slug === 'dedicated-team'
      ? '0 0 110 80'
      : slug === 'fixed-scope-project' || slug === 'white-label-partner'
        ? '0 0 106 82'
        : slug === 'support-maintenance'
          ? '0 0 92 88'
          : '0 0 88 84'

  return (
    <div className="ww-art" aria-hidden="true">
      <svg viewBox={viewBox} fill="none" focusable="false">
        {renderMark()}
      </svg>
    </div>
  )
}
