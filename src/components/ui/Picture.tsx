import React from 'react';

interface PictureProps {
  name: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** The hero render is 16:9 and exported wider than the 4:3 service renders. */
  wide?: boolean;
}

const Picture: React.FC<PictureProps> = ({ name, alt, sizes, priority = false, className = '', wide = false }) => {
  const widths = wide ? [960, 1600, 2400] : [640, 1024, 1600];
  const [w, h] = wide ? [2400, 1350] : [1600, 1200];
  // React 18 forwards only the lowercase attribute.
  const priorityAttr = priority ? ({ fetchpriority: 'high' } as Record<string, string>) : {};
  return (
    <img
      src={`/img/${name}-${widths[1]}.webp`}
      srcSet={widths.map((x) => `/img/${name}-${x}.webp ${x}w`).join(', ')}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      className={className}
      {...priorityAttr}
    />
  );
};

export default Picture;
