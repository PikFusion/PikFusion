import { SITE_URL, company } from './site';
import { services } from './services';

export interface PageMeta { path: string; name: string; title: string; description: string; image: string }

const page = (path: string, name: string, title: string, description: string, image = 'og'): PageMeta =>
  ({ path, name, title, description, image });

/** Every indexable page. The sitemap, pre-renderer and document head all read from this list. */
export const pages: PageMeta[] = [
  page('/', 'Home', 'PikFusion | Technology, Healthcare & Outsourcing Services', 'PikFusion provides IT services, medical coding, healthcare BPO, business outsourcing and AI and machine learning services for growing organizations.'),
  page('/about', 'About Us', 'About PikFusion | Your Digital Growth Partner', 'Meet PikFusion, a web development and digital solutions company building fast, scalable, secure products. Read about our approach and values.', 'about'),
  page('/services', 'Services', 'Our Services: IT, Healthcare, Outsourcing & AI | PikFusion', 'Explore PikFusion services across five areas: IT services, medical coding, outsourcing, healthcare BPO, and artificial intelligence and machine learning.', 'services'),
  page('/industries', 'Industries', 'Industries & Global Reach | PikFusion', 'See where PikFusion websites are live across 10+ countries and the industries we build for, from e-commerce and healthcare to education and hospitality.', 'services'),
  ...services.map((s) => page(s.path, s.name, s.title, s.description, s.image)),
  page('/contact', 'Contact Us', 'Contact PikFusion | Discuss Your Project', 'Talk to PikFusion about your project. Send an enquiry, email admin@pikfusion.com or call our team Monday to Saturday to discuss your requirements.'),
  page('/privacy-policy', 'Privacy Policy', 'Privacy Policy | PikFusion', 'How PikFusion Private Limited collects, uses and protects personal information when you visit our website, contact our team or enquire about our services.'),
  page('/terms-and-conditions', 'Terms of Service', 'Terms of Service | PikFusion', 'The terms that govern use of the PikFusion website and our professional services, covering proposals, payment, intellectual property and liability.'),
];

export const notFound = page('/404', 'Page not found', 'Page not found | PikFusion', 'The page you were looking for could not be found.');

export const normalize = (path: string) => (path.length > 1 ? path.replace(/\/+$/, '') : path);
export const metaFor = (path: string) => pages.find((p) => p.path === normalize(path)) ?? notFound;
export const canonical = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`;

export const crumbsFor = (path: string) => {
  const parts = normalize(path).split('/').filter(Boolean);
  const trail = parts.map((_, i) => metaFor(`/${parts.slice(0, i + 1).join('/')}`));
  return [pages[0], ...trail];
};

/** JSON-LD built only from facts that appear on the site. */
export const structuredData = (path: string) => {
  const meta = metaFor(path);
  if (meta === notFound) return null;
  const url = canonical(meta.path);
  const org = `${SITE_URL}/#organization`;
  const service = services.find((s) => s.path === meta.path);
  const pageType = meta.path === '/about' ? 'AboutPage' : meta.path === '/contact' ? 'ContactPage' : meta.path === '/services' ? 'CollectionPage' : 'WebPage';

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': org,
      name: company.name,
      legalName: company.legalName,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo.png`,
      email: company.emails[0],
      telephone: company.phones.map((p) => p.href.replace('tel:', '')),
      address: {
        '@type': 'PostalAddress',
        streetAddress: company.address.street,
        addressLocality: company.address.city,
        addressRegion: company.address.state,
        postalCode: company.address.postalCode,
        addressCountry: company.address.country,
      },
      sameAs: [company.social.instagram.split('?')[0], company.social.linkedin],
    },
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: company.name, inLanguage: 'en', publisher: { '@id': org } },
    {
      '@type': pageType,
      '@id': `${url}#webpage`,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': service ? `${url}#service` : org },
      ...(meta.path !== '/' && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
    },
  ];
  if (meta.path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbsFor(meta.path).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: canonical(c.path) })),
    });
  }
  if (service) {
    graph.push({
      '@type': 'Service',
      '@id': `${url}#service`,
      name: service.name,
      serviceType: service.name,
      description: service.description,
      url,
      provider: { '@id': org },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: service.capabilities.h,
        itemListElement: service.offerings
          ? service.offerings.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o.name, description: o.lead, url: `${url}#${o.id}` } }))
          : service.capabilities.items.map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description } })),
      },
    });
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: service.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** Head markup written into each pre-rendered HTML file. */
export const headHtml = (path: string) => {
  const meta = metaFor(path);
  const missing = meta === notFound;
  const image = `${SITE_URL}/img/og/${meta.image}.jpg`;
  const data = structuredData(path);
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}">`,
    `<meta name="robots" content="${missing ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">`,
    ...(missing ? [] : [
      `<link rel="canonical" href="${canonical(meta.path)}">`,
      `<meta property="og:type" content="website">`,
      `<meta property="og:site_name" content="PikFusion">`,
      `<meta property="og:title" content="${esc(meta.title)}">`,
      `<meta property="og:description" content="${esc(meta.description)}">`,
      `<meta property="og:url" content="${canonical(meta.path)}">`,
      `<meta property="og:image" content="${image}">`,
      `<meta property="og:image:width" content="1200">`,
      `<meta property="og:image:height" content="630">`,
      `<meta name="twitter:card" content="summary_large_image">`,
      `<meta name="twitter:title" content="${esc(meta.title)}">`,
      `<meta name="twitter:description" content="${esc(meta.description)}">`,
      `<meta name="twitter:image" content="${image}">`,
      `<script type="application/ld+json" id="ld">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`,
    ]),
  ].join('\n  ');
};
