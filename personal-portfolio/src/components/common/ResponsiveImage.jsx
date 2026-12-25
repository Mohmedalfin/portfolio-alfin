/**
 * Renders an `Image` record. `priority` is for the one image that is visible first.
 * A record with `sources` also needs `sizes`: how wide the layout draws the image.
 */
export default function ResponsiveImage({ image, sizes, priority = false, className }) {
  const img = (
    <img
      className={className}
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );

  if (!image.sources) return img;

  return (
    <picture>
      {image.sources.map((source) => (
        <source key={source.type} type={source.type} srcSet={source.srcSet} sizes={sizes} />
      ))}
      {img}
    </picture>
  );
}
