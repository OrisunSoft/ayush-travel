/**
 * Responsive WebP image. Pass `src` without extension for images that have a
 * `-sm` variant (destinations), or a full path otherwise. Lazy by default;
 * width/height reserve space so nothing shifts while loading.
 */
export default function Img({ src, alt, className = '', eager = false, sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw', width = 1200, height = 800 }) {
  const hasVariants = !/\.\w+$/.test(src)
  return (
    <img
      src={hasVariants ? `${src}.webp` : src}
      srcSet={hasVariants ? `${src}-sm.webp 600w, ${src}.webp 1200w` : undefined}
      sizes={hasVariants ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  )
}
