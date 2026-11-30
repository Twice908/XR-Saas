/**
 * The site can live under a sub-path (GitHub Pages serves it at /XR-Saas). Next.js prefixes its own
 * scripts and styles; anything we write by hand (links, models, images, video) goes through `withBase`.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

export const withBase = (path: string) => (path.startsWith('/') ? `${BASE_PATH}${path}` : path)
