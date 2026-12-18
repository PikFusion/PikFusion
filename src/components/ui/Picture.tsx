import React from 'react';
import { lqip } from '../../data/lqip';

/** hero: 16:10 home image. photo: 4:3 page and service images. section: 4:3 images in the IT Services sections. */
const sets = {
  hero: { widths: [960, 1600], w: 1600, h: 1000 },
  photo: { widths: [640, 1024, 1600], w: 1600, h: 1200 },
  section: { widths: [640, 800], w: 800, h: 600 },
};

interface PictureProps {
  name: string;
  alt: string;
  sizes: string;
  set?: keyof typeof sets;
  priority?: boolean;
  className?: string;
}

const Picture: React.FC<PictureProps> = ({ name, alt, sizes, set = 'photo', priority = false, className = '' }) => {
  const { widths, w, h } = sets[set];
  // React 18 forwards only the lowercase attribute.
  const priorityAttr = priority ? ({ fetchpriority: 'high' } as Record<string, string>) : {};
  return (
    <img
      src={`/img/${name}-${widths[widths.length - 1]}.webp`}
      srcSet={widths.map((x) => `/img/${name}-${x}.webp ${x}w`).join(', ')}
      sizes={sizes}
      width={w}
      height={h}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      style={lqip[name] ? { backgroundImage: `url(${lqip[name]})` } : undefined}
      className={`bg-cover bg-center ${className}`}
      {...priorityAttr}
    />
  );
};

export default Picture;
