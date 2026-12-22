import type { Plugin } from 'vite';
import { SERVICES } from './src/data/services';
import { SITE } from './src/lib/site';

/**
 * Build-time SEO: injects the head tags, structured data and a crawlable copy of the
 * page text into index.html, and emits robots.txt and sitemap.xml.
 *
 * The site is a client-rendered React page, so without this the HTML a crawler downloads
 * is an empty <div>. The static copy below is replaced by React as soon as it mounts.
 *
 * Set SITE_URL (for example https://hvconsultancy.in) when a real domain is connected.
 */
const SITE_URL = (process.env.SITE_URL ?? 'https://hv-consultancy-one.vercel.app').replace(/\/$/, '');
const NAME = 'HV Consultancy';
const CITY = 'Hyderabad';
const TAGLINE = 'Business compliance services in Hyderabad';
const DESCRIPTION =
  'Labour licence, GST, PF, ESI, TDS, FSSAI, PSARA, audit, accounting, income tax, firm and MSME registration, DSC and payroll in Hyderabad.';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Only facts we know are included. Opening hours are not confirmed, so they are left out. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/hv-logo.png`,
  image: `${SITE_URL}/assets/hv-logo.png`,
  description: DESCRIPTION,
  slogan: 'Compliance handled.',
  areaServed: { '@type': 'City', name: CITY },
  telephone: SITE.phoneTel,
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Dammaiguda',
    addressLocality: CITY,
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  knowsLanguage: 'en-IN',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Compliance services',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, description: s.desc, areaServed: CITY },
    })),
  },
};

const headTags = `
    <link rel="canonical" href="${SITE_URL}/" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta property="og:site_name" content="${NAME}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:url" content="${SITE_URL}/" />
    <meta property="og:image" content="${SITE_URL}/assets/hv-logo.png" />
    <meta property="og:image:alt" content="HV Consultancy logo" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${NAME} · ${TAGLINE}" />
    <meta name="twitter:description" content="${esc(DESCRIPTION)}" />
    <meta name="twitter:image" content="${SITE_URL}/assets/hv-logo.png" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="manifest" href="/site.webmanifest" />
    <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
  `;

/** Plain, semantic copy of the page for crawlers and link previews. Visually hidden. */
const staticContent = `<div class="seo-static">
      <h1>${NAME}: ${TAGLINE}</h1>
      <p>${esc(DESCRIPTION)}</p>
      <h2>Our services</h2>
      ${SERVICES.map(
        (s) => `<section>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.desc)}</p>
        ${s.about.map((p) => `<p>${esc(p)}</p>`).join('\n        ')}
      </section>`,
      ).join('\n      ')}
      <h2>Contact</h2>
      <p>Talk to ${NAME} in ${CITY} about licences, registrations, tax filings, audit, payroll and manpower.</p>
      <p>Phone: ${SITE.phoneDisplay}. Email: ${SITE.email}. Office: ${esc(SITE.address)}.</p>
    </div>`;

export function seoPlugin(): Plugin {
  return {
    name: 'hv-seo',
    transformIndexHtml(html) {
      return html
        .replace('</head>', `${headTags}</head>`)
        .replace('<div id="root"></div>', `<div id="root">${staticContent}</div>`);
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${SITE_URL}/</loc>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`,
      });
    },
  };
}
