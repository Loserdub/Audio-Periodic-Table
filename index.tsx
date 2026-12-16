import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import App, { hub, sections } from './App';

const publisher = { '@id': hub + '#organization', '@type': 'Organization', name: 'Trust Node Logic', url: hub };
const author = { '@id': hub + '#person', '@type': 'Person', name: 'Justin Ray', alternateName: 'JRAY', url: hub + 'about.html' };

export function landingPage(html: string, siteUrl?: string) {
  // Only identify this page by an absolute URL when its public host is known.
  const canonical = siteUrl ? new URL(siteUrl) : undefined;
  if (canonical && (canonical.protocol !== 'https:' || canonical.search || canonical.hash ||
      canonical.username || canonical.password || !canonical.pathname.endsWith('/'))) {
    throw new Error('SITE_URL must be an HTTPS site root ending in /, without credentials, query or fragment.');
  }

  const graph = {
    '@context': 'https://schema.org', '@type': 'ProfilePage',
    name: 'JRAY · Justin Ray | Trust Node Logic', url: canonical?.href,
    mainEntity: author, publisher,
    isPartOf: { '@id': hub + '#website', '@type': 'WebSite', name: publisher.name, url: hub },
    relatedLink: sections.map(section => section.url),
  };
  const head = <>
    {canonical && <link rel="canonical" href={canonical.href} />}
    {canonical && <meta property="og:url" content={canonical.href} />}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  </>;
  return html.replace('</head>', () => renderToStaticMarkup(head) + '</head>')
    .replace('<!--landing-->', () => renderToStaticMarkup(<App />));
}

export function shortcut(title: string, url: string) {
  return '<!doctype html>' + renderToStaticMarkup(
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{`${title} | Trust Node Logic`}</title>
        <meta name="robots" content="noindex" />
        <link rel="canonical" href={url} />
        <meta httpEquiv="refresh" content={`0;url=${url}`} />
      </head>
      <body><a href={url}>Continue to {title} on trustnodelogic.com</a></body>
    </html>
  );
}
