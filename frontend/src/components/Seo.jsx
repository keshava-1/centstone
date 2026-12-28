import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import company from '@/data/company.json';

const SITE_URL = 'https://subtle-zuccutto-82e587.netlify.app';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
const DEFAULT_DESCRIPTION =
  'Centstone connects employers and job seekers across nine industries through contract, contract-to-direct, and direct hiring staffing solutions.';

function upsertMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    document.head.appendChild(el);
  }
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function Seo({ title, description, breadcrumbs = [], canonicalPath }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const rawTitle = title
      ? title.includes(company.name)
        ? title
        : `${title} | ${company.name}`
      : `${company.name} | Staffing & Workforce Solutions`;
    const fullTitle = rawTitle.length > 59 ? `${rawTitle.slice(0, 56).trimEnd()}...` : rawTitle;
    document.title = fullTitle;

    const metaDescription = (description || DEFAULT_DESCRIPTION).trim();
    const cleanPath = (canonicalPath ?? pathname) === '/'
      ? '/'
      : (canonicalPath ?? pathname).replace(/\/+$/, '');
    const canonicalUrl = `${SITE_URL}${cleanPath}`;

    upsertMeta('meta[name="description"]', { name: 'description', content: metaDescription });
    upsertMeta('meta[name="robots"]', { name: 'robots', content: 'noindex, nofollow' });
    upsertLink('canonical', canonicalUrl);

    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle });
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: metaDescription });
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: DEFAULT_OG_IMAGE });
    upsertMeta('meta[property="og:image:width"]', { property: 'og:image:width', content: '1200' });
    upsertMeta('meta[property="og:image:height"]', { property: 'og:image:height', content: '630' });

    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle });
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: metaDescription });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: DEFAULT_OG_IMAGE });

    const existingScript = document.getElementById('breadcrumb-jsonld');
    if (breadcrumbs && breadcrumbs.length > 0) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.label,
          item: crumb.to ? `${SITE_URL}${crumb.to}` : canonicalUrl,
        })),
      };
      const script = existingScript || document.createElement('script');
      script.id = 'breadcrumb-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schema);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, breadcrumbs, canonicalPath, pathname]);

  return null;
}
