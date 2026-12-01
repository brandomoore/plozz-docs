import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from 'node:fs';
import { resolve } from 'node:path';
import * as pagefind from 'pagefind';
import { ROOT, SITE, readJson, readBaseline, validatePages, validateState, markdown, escapeHtml as e, pagePath, headingSlug, sha256, plainText as plain } from './lib.mjs';
import { brandIcon, uiIcon as icon, platformIcons, iconLicense } from './visuals.mjs';

const pages = validatePages(readJson('content/pages.json'));
const state = validateState(readJson('source-state.json'), pages);
const policy = readBaseline();
const output = resolve(ROOT, 'dist');
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
for (const file of ['docs.css', 'docs.js', 'logo.svg', 'plozz-wordmark.svg', 'manrope.woff2', 'font-license.txt']) copyFileSync(resolve(ROOT, 'public', file), resolve(output, file));
const displayDate = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' });
const cssVersion = sha256(readFileSync(resolve(ROOT, 'public/docs.css')));
const scriptVersion = sha256(readFileSync(resolve(ROOT, 'public/docs.js')));
const iconUrl = `/logo.svg?v=${sha256(readFileSync(resolve(ROOT, 'public/logo.svg')))}`;
const wordmarkUrl = `/plozz-wordmark.svg?v=${sha256(readFileSync(resolve(ROOT, 'public/plozz-wordmark.svg')))}`;
const brandLinks = `<div class="brand"><a href="https://plozz.app/" aria-label="Plozz homepage"><img src="${wordmarkUrl}" alt="" width="56" height="29"><span class="brand-name">Plozz</span></a><a class="brand-docs" href="/" aria-label="Plozz Docs home">Docs</a></div>`;
// Match plozz.app's content-versioned image URL, not the cached legacy URL.
const socialImage = 'https://plozz.app/og-image.png?v=783203ae33600ae4';
const formatsUrl = 'https://plozz.app/formats';
const homeTitle = 'Plozz Docs';
const homeDescription = 'Browse Plozz guides for Apple TV, iPhone, and iPad. Check format compatibility, explore your library and playback options, or troubleshoot a problem.';
const homePage = { title: homeTitle, seoTitle: 'Plozz Docs | Compatibility, playback and troubleshooting', description: homeDescription, sections: [] };
// A route migration changes the search index even if no guide text changed.
const searchHash = sha256(JSON.stringify([state.contentHash, pages.map(page => pagePath(page.slug))]));
const json = value => JSON.stringify(value).replaceAll('<', '\\u003c').replaceAll('>', '\\u003e');
const setupIcons = new Map([['getting-started', 'start'], ['servers', 'server'], ['network-shares', 'folder']]);
const sectionIcons = {
  Library: 'library', Playback: 'playback',
  Personalize: 'personalize', 'Accounts & sync': 'accounts', Help: 'help',
};
const data = pages.map(page => {
  const source = readFileSync(resolve(ROOT, 'content', page.file), 'utf8');
  const tokens = markdown.parse(source, {});
  const headings = tokens.flatMap((token, index) => token.type === 'heading_open' && token.tag === 'h2'
    ? [{ id: token.attrGet('id'), title: plain(tokens.slice(index, index + 3)), index }] : []);
  const sections = headings.map((heading, index) => ({
    id: heading.id, title: heading.title,
    html: markdown.renderer.render(tokens.slice(heading.index + 3, headings[index + 1]?.index ?? tokens.length), markdown.options, {}),
  }));
  // The field list and relocated note are reader layouts, not changes to indexed or audited prose.
  const articleTokens = page.slug === 'platform-controls' ? markdown.parse(source, { article: page.slug }) : tokens;
  return { ...page, tokens: articleTokens, sections, introText: plain(tokens.slice(3, headings[0]?.index ?? tokens.length)) };
});
const setup = data.find(page => page.slug === 'getting-started');
const installLink = setup.tokens
  .flatMap(token => token.children ?? [])
  .find(token => token.type === 'link_open' && /^https:\/\/(?:testflight\.apple\.com\/join\/|apps\.apple\.com\/)/.test(token.attrGet('href')))
  ?.attrGet('href');
function navigation(current) {
  const activeSection = pages.find(page => page.slug === current)?.section;
  const link = (page, symbol) => `<a href="${pagePath(page.slug)}" data-slug="${page.slug}" data-title="${e(page.title.toLowerCase())}"${page.slug === current ? ' aria-current="page"' : ''}>${symbol ? icon(symbol) : ''}${e(page.title)}</a>`;
  const setupLinks = pages.filter(page => page.section === 'Connect').map(page => link(page, setupIcons.get(page.slug) ?? 'connect')).join('');
  const topics = policy.sections.filter(section => section !== 'Connect').map(section => {
    const members = pages.filter(page => page.section === section);
    if (!members.length) return '';
    return `<details class="nav-group"${section === activeSection ? ' open' : ''}><summary>${icon(sectionIcons[section])}${e(section)}<span class="chevron" aria-hidden="true"></span></summary><div class="nav-items">${members.map(page => link(page)).join('')}</div></details>`;
  }).join('');
  return `${setupLinks ? `<section class="nav-section nav-setup"><h2>Setup</h2>${setupLinks}</section>` : ''}${topics ? `<section class="nav-section"><h2>Using Plozz</h2>${topics}</section>` : ''}`;
}
function resources() {
  return `<nav class="sidebar-resources" aria-label="Resources"><a href="${formatsUrl}">${icon('library')}Format support${icon('external')}</a><a href="https://plozz.app/discord">${brandIcon('discord')}Discord${icon('external')}</a><a href="https://github.com/brandomoore/Plozz">${brandIcon('github')}GitHub${icon('external')}</a></nav>`;
}
function contents(page, rail = false) {
  const links = page.sections.map(section => `<li><a href="#${section.id}" data-toc-link>${e(section.title)}</a></li>`).join('');
  return rail
    ? `<aside class="toc-rail"><nav aria-label="On this page"><p>On this page</p><ul>${links}</ul></nav></aside>`
    : `<details class="mobile-toc"><summary>On this page<span class="chevron" aria-hidden="true"></span></summary><ul>${links}</ul></details>`;
}
function homepage() {
  const setupPath = pagePath(setup.slug);
  const bookmarks = [{ id: 'get-started', title: setup.title, href: setupPath },
    ...setup.sections.map(({ id, title }) => ({ id, title, href: `${setupPath}#${id}` }))];
  const answer = (slug, anchor, label) => {
    if (!data.find(page => page.slug === slug)?.sections.some(section => section.id === anchor)) {
      throw new Error(`Missing homepage answer: ${slug}#${anchor}`);
    }
    return `<li><a href="${pagePath(slug)}#${anchor}">${e(label)}</a></li>`;
  };
  return `<article class="home-article"><header class="home-intro">
    <div><h1>${homeTitle}</h1><ul class="platform-labels" role="list" aria-label="Platforms">${Object.entries(platformIcons).map(([platform, symbol]) => `<li>${icon(symbol)}${e(platform)}</li>`).join('')}</ul></div>
    <a href="${setupPath}" class="button primary">${e(setup.title)}${icon('arrow')}</a></header>
    <section class="home-topics" id="all-guides" aria-labelledby="how-to-guides">
    <div class="home-section-heading"><h2 id="how-to-guides">How-to guides</h2><a href="${formatsUrl}">Formats &amp; compatibility${icon('external')}</a></div>
    <div class="home-answers"><nav aria-labelledby="guides-connect"><h3 id="guides-connect">${icon('server')}Connect a source</h3><ul>
      ${answer('servers', 'add-a-connection', 'Media server')}
      ${answer('network-shares', 'connect-a-folder', 'Network folder')}
    </ul></nav><nav aria-labelledby="guides-accounts-sync"><h3 id="guides-accounts-sync">${icon('accounts')}Profiles and devices</h3><ul>
      ${answer('parental-controls', 'set-up-a-kids-profile', 'Set up a Kids profile')}
      ${answer('profiles-and-sync', 'restore-an-existing-setup', 'Restore from iCloud')}
    </ul></nav><nav id="guides-personalize" aria-labelledby="guides-library"><h3 id="guides-library">${icon('library')}Library and Home</h3><ul>
      ${answer('library', 'browse-a-library', 'Filter and sort')}
      ${answer('home-and-navigation', 'choose-home-rows', 'Choose Home rows')}
    </ul></nav><nav aria-labelledby="guides-playback"><h3 id="guides-playback">${icon('playback')}Playback settings</h3><ul>
      ${answer('playback', 'choose-audio-or-a-version', 'Audio and versions')}
      ${answer('subtitles', 'choose-a-track', 'Subtitle tracks')}
    </ul></nav></div></section>
    <nav class="home-help" aria-labelledby="guides-help"><h2 id="guides-help"><a href="${pagePath('troubleshooting')}">Troubleshooting${icon('arrow')}</a></h2><ul>
      ${answer('troubleshooting', 'cannot-connect-or-sign-in', 'Connection or sign-in issues')}
      ${answer('troubleshooting', 'a-library-title-or-picture-is-wrong', 'Missing titles')}
      ${answer('troubleshooting', 'playback-or-downloads-fail', 'Video won’t play')}
    </ul></nav>
    ${bookmarks.map(({ id, title, href }) => `<a class="setup-bookmark" id="${id}" href="${href}">Open guide: ${e(title)}</a>`).join('')}</article>`;
}
function article(page) {
  const heading = page.tokens.findIndex(token => token.type === 'heading_open' && token.tag === 'h1');
  const headingHtml = markdown.renderer.render(page.tokens.slice(heading, heading + 3), markdown.options, {});
  const tokens = [...page.tokens.slice(0, heading), ...page.tokens.slice(heading + 3)];
  const introEnd = tokens[0]?.type === 'paragraph_open' ? tokens.findIndex(token => token.type === 'paragraph_close' && token.level === 0) : -1;
  const intro = introEnd >= 0 ? markdown.renderer.render(tokens.slice(0, introEnd + 1), markdown.options, {}) : '';
  const rest = markdown.renderer.render(tokens.slice(introEnd + 1), markdown.options, {});
  const platforms = page.platforms ? `<ul class="platform-labels" role="list" aria-label="Applies to">${page.platforms.map(platform =>
    `<li>${icon(platformIcons[platform])}${e(platform)}</li>`).join('')}</ul>` : '';
  const path = `<nav class="guide-path" aria-label="Breadcrumb"><a href="/#all-guides">Guides</a><span aria-hidden="true">/</span><a href="/#guides-${headingSlug(page.section)}">${e(page.section)}</a></nav>`;
  const title = `<header class="article-header"><div class="article-context">${path}${platforms}</div>${headingHtml}</header>`;
  return `<article class="article-body">${title}<div class="article-lead">${intro}</div>${page.sections.length > 1 ? contents(page) : ''}<div class="article-prose">${rest}</div></article>`;
}
function related(page) {
  if (!page?.slug) return '';
  const members = pages.filter(candidate => candidate.section === page.section);
  const index = members.findIndex(candidate => candidate.slug === page.slug);
  const neighbors = [members[index + 1], members[index - 1]].filter(Boolean);
  return neighbors.length ? `<section class="related-guides" aria-label="Related guides"><p class="related-label">Keep exploring</p><div>${neighbors.map(candidate => `<a href="${pagePath(candidate.slug)}"><span>${e(candidate.title)}</span>${icon('arrow')}<p>${e(candidate.description)}</p></a>`).join('')}</div></section>` : '';
}
function shell(page, content) {
  const home = page === homePage;
  const path = home ? '/' : page ? pagePath(page.slug) : '/404';
  const title = page?.seoTitle ?? 'Page not found — Plozz docs';
  const description = page?.description ?? 'Find Plozz setup, playback, settings and troubleshooting guides.';
  const updatedAt = page?.slug ? state.pages[page.slug].updatedAt : null;
  const canonical = SITE + path;
  const structured = page ? [
    { '@context': 'https://schema.org', '@type': home ? 'CollectionPage' : 'TechArticle', headline: page.title, description, url: canonical, mainEntityOfPage: canonical,
      dateModified: updatedAt ?? undefined, about: { '@type': 'SoftwareApplication', name: 'Plozz', url: 'https://plozz.app' } },
    ...(home ? [] : [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Plozz docs', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: page.title, item: canonical },
    ] }]),
  ] : [];
  return `<!doctype html>
<!-- ${iconLicense} -->
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(description)}">
${page ? '' : '<meta name="robots" content="noindex,follow">'}
<link rel="canonical" href="${canonical}"><link rel="icon" href="${iconUrl}" type="image/svg+xml">
<meta property="og:type" content="${page && !home ? 'article' : 'website'}"><meta property="og:site_name" content="Plozz docs">
<meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="${canonical}">
<meta property="og:image" content="${socialImage}"><meta property="og:image:alt" content="Plozz media and IPTV player for Apple TV, iPhone and iPad">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${e(title)}"><meta name="twitter:description" content="${e(description)}"><meta name="twitter:image" content="${socialImage}">
<link rel="stylesheet" href="/docs.css?v=${cssVersion}"><link rel="preload" as="font" type="font/woff2" href="/manrope.woff2" crossorigin>
<meta name="theme-color" content="#101012">${structured.length ? `<script type="application/ld+json">${json(structured)}</script>` : ''}</head><body data-search-hash="${searchHash}">
<a class="skip" href="#main">Skip to content</a>
<header class="site-header"><div class="header-inner"><a class="menu-trigger icon-button" href="#docs-sidebar" data-open-navigation aria-label="Open guides" aria-haspopup="dialog" aria-controls="docs-navigation-dialog">${icon('menu')}</a>${brandLinks}<a class="search-trigger" href="#docs-sidebar" data-open-search aria-label="Search documentation" aria-haspopup="dialog" aria-controls="docs-search-dialog">${icon('search')}<span>Search documentation</span><kbd>/</kbd></a><div class="header-links">${installLink ? `<a href="${e(installLink)}" class="button primary get-app">Get Plozz${icon('arrow')}</a>` : ''}</div></div></header>
<div class="docs-shell"><aside class="sidebar" id="docs-sidebar"><nav class="sidebar-nav" aria-label="Documentation">${navigation(page?.slug)}</nav>${resources()}</aside>
<main id="main" class="docs-main${home ? ' home-main' : ''}"><div class="article-grid${(page?.sections.length ?? 0) < 2 ? ' no-rail' : ''}"><div class="article-content">${page ? content : `<article class="article-body"><header class="article-header"><p class="eyebrow">Plozz documentation</p><h1>Page not found</h1></header><p><a href="/">Open the guides.</a></p></article>`}${related(page)}<footer>${updatedAt ? `<p class="updated">Last updated <time datetime="${e(updatedAt)}">${displayDate.format(new Date(updatedAt))}</time>.</p>` : ''}<div class="footer-links"><a href="https://github.com/brandomoore/plozz-docs${page?.file ? `/blob/main/content/${page.file}` : ''}">Documentation source</a><a href="https://github.com/brandomoore/plozz-docs/issues">Report a docs problem</a></div></footer></div>${page && page.sections.length > 1 ? contents(page, true) : ''}</div></main></div>
<dialog id="docs-search-dialog" class="search-dialog" aria-label="Search documentation"><div class="search-input-row">${icon('search')}<div class="search-field"><input id="guide-search" type="search" placeholder=" " autocomplete="off"><label for="guide-search">Search documentation</label></div><button class="icon-button" type="button" data-close-search aria-label="Close search"><kbd aria-hidden="true">/</kbd>${icon('close')}</button></div><div class="search-reveal"><div class="search-details"><div class="search-content"><p id="search-status" role="status" hidden></p><ul id="search-results" aria-label="Search results" hidden></ul></div><div class="search-hints"><span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd>Enter</kbd> Open</span><span><kbd>Esc</kbd> Close</span></div></div></div></dialog>
<dialog id="docs-navigation-dialog" class="navigation-dialog" aria-label="Browse guides"><div class="navigation-panel"><div class="navigation-heading">${brandLinks}<button class="icon-button" type="button" data-close-navigation aria-label="Close guides">${icon('close')}</button></div><nav class="sidebar-nav" aria-label="Mobile documentation">${navigation(page?.slug)}</nav>${resources()}</div></dialog>
<script src="/docs.js?v=${scriptVersion}" defer></script></body></html>`;
}
writeFileSync(resolve(output, 'index.html'), shell(homePage, homepage()));
for (const page of data) {
  const destination = resolve(output, page.slug);
  mkdirSync(destination, { recursive: true });
  writeFileSync(resolve(destination, 'index.html'), shell(page, article(page)));
}
writeFileSync(resolve(output, '404.html'), shell(null, ''));
writeFileSync(resolve(output, '_source.json'), JSON.stringify({
  repository: state.repository, ref: state.ref, commit: state.commit, verifiedAt: state.verifiedAt, contentHash: state.contentHash,
  coverageHash: state.coverageHash, policyHash: state.policyHash, sourceSnapshotHash: state.discovery.snapshotHash,
  sourceFilesAvailable: state.discovery.fileCount, baselineAreas: policy.areas.length,
}));
// Rank sections independently; navigation, related links and the directory aren't answers.
function checked(result) {
  if (result.errors.length) throw new Error(result.errors.join('\n'));
  return result;
}
try {
  const { index } = checked(await pagefind.createIndex({ excludeSelectors: ['[aria-hidden="true"]', 'svg'] }));
  for (const page of data) {
    const records = [{ title: page.title, html: `<p>${e(page.description)} ${e(page.introText)}</p>` }, ...page.sections];
    for (const { id, title, html } of records) {
      const body = html.replaceAll('<strong class="settings-path">', '<strong data-pagefind-weight="8">');
      checked(await index.addHTMLFile({
        url: pagePath(page.slug) + (id ? `#${id}` : ''),
        content: `<html lang="en"><head><meta data-pagefind-meta="guide[content]" content="${e(page.title)}"></head><body><h1>${e(title)}</h1>${body}</body></html>`,
      }));
    }
  }
  const bundle = resolve(output, 'pagefind', searchHash);
  checked(await index.writeFiles({ outputPath: bundle }));
  copyFileSync(new URL('../LICENSE/LICENSE', import.meta.resolve('pagefind')), resolve(bundle, 'license.txt'));
} finally {
  await pagefind.close();
}
writeFileSync(resolve(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}/</loc></url>${pages.map(page => `<url><loc>${SITE}${pagePath(page.slug)}</loc><lastmod>${state.pages[page.slug].updatedAt.slice(0, 10)}</lastmod></url>`).join('')}</urlset>`);
writeFileSync(resolve(output, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /freshness.json\nDisallow: /_source.json\nDisallow: /pagefind/\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${pages.length} source-checked pages covering ${policy.areas.length} reader-task areas.`);
