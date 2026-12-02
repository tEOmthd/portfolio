// Image WebP avec ses tailles ; chargée en différé sauf si elle est dans le premier écran
function Img({ image, alt, sizes, lazy = true, className }) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? sizes : undefined}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={lazy ? 'lazy' : undefined}
      decoding="async"
      className={className}
    />
  );
}

export default Img;
