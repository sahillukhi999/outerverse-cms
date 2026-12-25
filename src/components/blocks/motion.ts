import type React from 'react'

/** Timing and distance for one moving part: d = delay in seconds, t = loop length, x / y = how far it travels. */
export const mv = (o: { d?: number; t?: number; x?: number; y?: number; h?: number }) =>
  ({
    ...(o.d !== undefined && { '--d': `${o.d}s` }),
    ...(o.t !== undefined && { '--T': `${o.t}s` }),
    ...(o.x !== undefined && { '--x': `${o.x}px` }),
    ...(o.y !== undefined && { '--y': `${o.y}px` }),
    ...(o.h !== undefined && { '--h': `${o.h}px` }),
  }) as React.CSSProperties
