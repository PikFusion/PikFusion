import React from 'react';
import Breadcrumbs from './Breadcrumbs';
import Picture from './ui/Picture';

interface Props {
  path: string;
  title: string;
  lead: string;
  image?: string;
  alt?: string;
  /** small: a quieter, narrower photo beside a wider title. */
  imageSize?: 'small' | 'large';
  children?: React.ReactNode;
  /** A drawn graphic shown in place of a photo. */
  visual?: React.ReactNode;
}

/** Opening section for inner pages: breadcrumb, title, summary and one photograph. */
const PageHeader: React.FC<Props> = ({ path, title, lead, image, alt = '', imageSize = 'large', visual, children }) => (
  <section className="border-b border-line bg-mist">
    <div className="wrap grid items-center gap-x-14 gap-y-10 py-12 lg:grid-cols-12 lg:py-16">
      <div className={visual ? 'lg:col-span-7' : image ? (imageSize === 'small' ? 'lg:col-span-7' : 'lg:col-span-6') : 'lg:col-span-9'}>
        <Breadcrumbs path={path} />
        <h1 className="enter mt-6 text-h1">{title}</h1>
        <p className="enter enter-2 mt-5 max-w-xl text-lead text-slate">{lead}</p>
        {children && <div className="enter enter-3 mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      {visual && <div className="enter enter-2 w-full lg:col-span-5">{visual}</div>}
      {!visual && image && (
        <div className={imageSize === 'small' ? 'lg:col-span-5 lg:justify-self-end' : 'lg:col-span-6'}>
          <div className={`photo ${imageSize === 'small' ? 'max-w-md border border-line shadow-[0_24px_50px_-34px_rgba(15,37,73,0.5)]' : ''}`}>
            <Picture
              priority
              name={image}
              alt={alt}
              sizes={imageSize === 'small' ? '(min-width: 1024px) 28rem, 92vw' : '(min-width: 1024px) 46vw, 92vw'}
              className={`w-full object-cover ${imageSize === 'small' ? 'aspect-[3/2]' : 'aspect-[4/3]'}`}
            />
          </div>
        </div>
      )}
    </div>
  </section>
);

export default PageHeader;
