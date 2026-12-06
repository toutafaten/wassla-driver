const express = require('express');
const compression = require('compression');
const path = require('path');
const { langs, ui, app: A } = require('./config/apps');

const PORT = process.env.PORT || 3002;
const SITE = (process.env.SITE_URL || 'https://driver.wassla-delivery.com').replace(/\/$/, '');
const MAIN_SITE = process.env.MAIN_SITE || 'https://wassla-delivery.com';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(compression());
app.use((req, res, next) => {
  res.set({ 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'X-Frame-Options': 'SAMEORIGIN' });
  next();
});
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: '7d',
  setHeaders: (res, f) => { if (/\.(css|js)$/.test(f)) res.setHeader('Cache-Control', 'no-cache'); }
}));

const urlOf = l => langs[l].prefix || '/';

function locals(l) {
  const L = langs[l];
  const canon = SITE + urlOf(l);
  return {
    key: A.key, lang: l, dir: L.dir, loc: L.loc, SITE, MAIN_SITE, canon,
    app: A, ui, langs,
    title: A.seoTitle[l], desc: A.seoDesc[l],
    ogImage: SITE + '/img/og-' + A.key + '.jpg',
    otherLocs: Object.keys(langs).filter(x => x !== l).map(x => langs[x].loc),
    alternates: Object.keys(langs).map(x => ({ l: x, href: SITE + urlOf(x) })),
    switchUrl: x => urlOf(x),
    tx: obj => obj[l],
    ld: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'MobileApplication', name: A.name, operatingSystem: A.os, applicationCategory: A.category, downloadUrl: [A.android, A.ios], inLanguage: l,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'DZD' }, publisher: { '@type': 'Organization', name: 'Wassla', url: MAIN_SITE } },
        { '@type': 'WebPage', '@id': canon + '#webpage', url: canon, name: A.seoTitle[l], description: A.seoDesc[l], inLanguage: l }
      ]
    }
  };
}

Object.keys(langs).forEach(l => app.get(urlOf(l), (req, res) => res.render('page', locals(l))));

// /go redirige vers le bon store selon l'appareil (utile pour un QR code)
app.get('/go', (req, res) => {
  const ua = req.get('user-agent') || '';
  res.redirect(302, /iPhone|iPad|iPod|Macintosh/i.test(ua) && !/Android/i.test(ua) ? A.ios : A.android);
});

app.get('/robots.txt', (req, res) => res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`));
app.get('/sitemap.xml', (req, res) => {
  const items = Object.keys(langs).map(l => {
    const alts = Object.keys(langs).map(x => `<xhtml:link rel="alternate" hreflang="${x}" href="${SITE}${urlOf(x)}"/>`).join('');
    return `<url><loc>${SITE}${urlOf(l)}</loc>${alts}<changefreq>monthly</changefreq><priority>${l === 'fr' ? '1.0' : '0.8'}</priority></url>`;
  });
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${items.join('')}</urlset>`);
});
app.get('/manifest.webmanifest', (req, res) => res.type('application/manifest+json').send(JSON.stringify({
  name: A.name, short_name: A.name, start_url: '/', display: 'browser', background_color: '#f85a06', theme_color: '#f85a06',
  icons: [{ src: '/img/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/img/icon-512.png', sizes: '512x512', type: 'image/png' }]
})));

app.use((req, res) => res.status(404).type('text/plain').send('404 – Page introuvable'));

app.listen(PORT, () => console.log('Livreurs – Wassla Driver sur http://localhost:' + PORT));
