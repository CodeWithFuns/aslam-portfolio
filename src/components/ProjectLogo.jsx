export default function ProjectLogo({ logo, variant = 'card' }) {
  if (!logo) return null;
  const portrait = logo.height > logo.width;
  const width = variant === 'card' ? (portrait ? 'w-11' : 'w-28') : (portrait ? 'w-20' : 'w-48');
  return (
    <img
      src={logo.src}
      srcSet={logo.srcSet}
      sizes={portrait ? (variant === 'card' ? '44px' : '80px') : undefined}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      loading={variant === 'card' ? 'lazy' : 'eager'}
      decoding="async"
      className={`${width} h-auto shrink-0 rounded-lg border border-line object-contain`}
    />
  );
}
