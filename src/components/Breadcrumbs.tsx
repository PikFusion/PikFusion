import React from 'react';
import { Link } from 'react-router-dom';
import { crumbsFor } from '../data/seo';

const Breadcrumbs: React.FC<{ path: string; dark?: boolean }> = ({ path, dark = false }) => {
  const crumbs = crumbsFor(path);
  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${dark ? 'text-slate-light' : 'text-slate'}`}>
      <ol className="flex flex-wrap items-center gap-x-2">
        {crumbs.map((crumb, i) => (
          <li key={crumb.path} className="flex items-center gap-x-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === crumbs.length - 1 ? (
              <span aria-current="page" className={`py-1 ${dark ? 'text-white' : 'text-ink'}`}>{crumb.name}</span>
            ) : (
              <Link to={crumb.path} className="py-1 underline decoration-transparent underline-offset-4 hover:decoration-current">{crumb.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;
