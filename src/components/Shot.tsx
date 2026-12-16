import { SNAPSHOTS_READY } from '@/lib/content'
import { withBase } from '@/lib/paths'

export const hasShot = (src: string) => SNAPSHOTS_READY.has(src)

/** A real screenshot from the product. Renders nothing until its file is listed in SNAPSHOTS_READY. */
export function Shot({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  if (!hasShot(src)) return null
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={withBase(src)} alt={alt} loading="lazy" className={className} />
}
