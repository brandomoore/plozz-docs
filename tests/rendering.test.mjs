import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { runInNewContext } from 'node:vm';
import { pathToFileURL } from 'node:url';
import { ROOT, readJson, markdown, pagePath, escapeHtml, validateEditorialScope, sha256 } from '../tools/lib.mjs';
import { diagramReferences, diagramFor } from '../tools/diagrams.mjs';
import { handleRequest } from '../worker/handler.mjs';

test('the shared design preserves every guide, anchor, article date and searchable section', async t => {
  const before = readFileSync(resolve(ROOT, 'source-state.json'), 'utf8');
  const result = spawnSync(process.execPath, ['tools/build.mjs'], { cwd: ROOT, encoding: 'utf8', timeout: 10_000 });
  assert.equal(result.status, 0, result.stderr);
  const pages = readJson('content/pages.json');
  const state = JSON.parse(before);
  const home = readFileSync(resolve(ROOT, 'dist/index.html'), 'utf8');
  const searchHash = home.match(/data-search-hash="([a-f0-9]{64})"/)[1];
  const context = { document: { body: { dataset: { searchHash } },
    querySelector: () => null, querySelectorAll: () => [], addEventListener() {} } };
  runInNewContext(readFileSync(resolve(ROOT, 'dist/docs.js'), 'utf8'), context);
  const asset = path => handleRequest(new Request(new URL(path, 'https://docs.plozz.app')),
    async pathname => new Response(readFileSync(resolve(ROOT, `dist${pathname}`))));
  for (const name of ['plozz-wordmark.svg', 'logo.svg']) {
    const response = await asset(`/${name}`);
    assert.equal(response.status, 200, name);
    assert.equal(await response.text(), readFileSync(resolve(ROOT, 'public', name), 'utf8'));
  }
  t.mock.method(globalThis, 'fetch', asset);
  const engine = await context.loadIndex(async path => {
    assert.equal(path, `/pagefind/${searchHash}/pagefind.js`);
    assert.equal((await asset(path)).status, 200);
    return import(pathToFileURL(resolve(ROOT, `dist${path}`)));
  });
  t.after(() => engine.destroy());
  const entries = await Promise.all((await engine.search(null)).results.map(hit => hit.data()));
  const indexedUrls = new Set(entries.map(entry => entry.url));
  assert(!indexedUrls.has('/'), 'Setup search results must not point to the homepage');
  validateEditorialScope(JSON.stringify(entries), 'search index');
  for (const [query, expected, excerpt] of [
    ...['version', 'versions'].map(query => [query, '/playback/#choose-audio-or-a-version', /Settings > Playback > Version selection/i]),
    ...['server sort of the versions', 'Is there any way to preserve server sort of the versions ?', 'server version order']
      .map(query => [query, '/playback/#choose-audio-or-a-version', /Settings > Playback > Version selection.*Use first from server/i]),
    ['app version for a bug report', '/feedback-and-bugs/#report-a-bug', /Plozz version and build/i],
    ['conversion', '/streaming-quality/#buffering-or-unavailable-choices', /conversion/i],
  ]) {
    const hits = (await engine.search(context.searchTerms(query))).results;
    assert(hits.length, query);
    const match = context.sectionMatch(await hits[0].data());
    assert.equal(match.path, expected, query);
    assert.match(match.snippet, excerpt, query);
  }
  let sharedSocialImage;
  const wordmarkVersion = sha256(readFileSync(resolve(ROOT, 'public/plozz-wordmark.svg')));
  for (const path of ['404.html', 'index.html', ...pages.map(page => `${page.slug}/index.html`)]) {
    const html = readFileSync(resolve(ROOT, 'dist', path), 'utf8');
    validateEditorialScope(html, path);
    assert.match(html, /<link rel="icon" href="\/logo\.svg\?v=[a-f0-9]{64}" type="image\/svg\+xml">/, path);
    const brands = [...html.matchAll(/<div class="brand">([\s\S]*?)<\/div>/g)];
    assert.equal(brands.length, 2, `Missing header or menu branding in ${path}`);
    for (const [, brand] of brands) {
      assert(brand.includes(`<a href="https://plozz.app/" aria-label="Plozz homepage"><img src="/plozz-wordmark.svg?v=${wordmarkVersion}" alt="" width="56" height="29"><span class="brand-name">Plozz</span></a>`), path);
      assert.match(brand, /<a class="brand-docs" href="\/" aria-label="Plozz Docs home">Docs<\/a>/);
    }
    assert.doesNotMatch(html, /\bredact(?:ed|ion)\b|patent|removed for legal reasons/i, path);
    const socialImage = html.match(/<meta property="og:image" content="([^"]+)">/)?.[1];
    assert.match(socialImage ?? '', /^https:\/\/plozz\.app\/og-image\.png\?v=[a-f0-9]{16}$/, `Unversioned social image in ${path}`);
    sharedSocialImage ??= socialImage;
    assert.equal(socialImage, sharedSocialImage, `Inconsistent social image in ${path}`);
    assert.equal(html.match(/<meta name="twitter:image" content="([^"]+)">/)?.[1], socialImage, `Twitter image mismatch in ${path}`);
  }
  for (const page of pages) {
    const html = readFileSync(resolve(ROOT, 'dist', page.slug, 'index.html'), 'utf8');
    const tokens = markdown.parse(readFileSync(resolve(ROOT, 'content', page.file), 'utf8'), { article: page.slug });
    const sectionCount = tokens.filter(token => token.type === 'heading_open' && token.tag === 'h2').length;
    const guidePath = pagePath(page.slug);
    const topicLink = html.match(/<nav class="guide-path"[^>]*>[\s\S]*?<a href="\/#(guides-[^"]+)">([^<]+)<\/a><\/nav>/);
    assert.equal(topicLink?.[2], escapeHtml(page.section), `Missing topic link in ${page.slug}`);
    assert(home.includes(`id="${topicLink[1]}"`), `Broken topic link in ${page.slug}`);
    assert(indexedUrls.has(guidePath), `Unsearchable guide: ${page.slug}`);
    assert.equal([...html.matchAll(/<h1\b/g)].length, 1, page.slug);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(ids.length, new Set(ids).size, `Duplicate ID in ${page.slug}`);
    for (let index = 0; index < tokens.length; index++) {
      const token = tokens[index];
      if (token.type === 'heading_open') {
        assert(ids.includes(token.attrGet('id')), `Lost heading in ${page.slug}`);
        if (token.tag === 'h2') assert(indexedUrls.has(`${guidePath}#${token.attrGet('id')}`), `Unsearchable section in ${page.slug}`);
        if (token.tag === 'h2' && sectionCount > 1) assert(html.includes(`href="#${token.attrGet('id')}" data-toc-link`), `Missing TOC link in ${page.slug}`);
      }
      if (token.type === 'paragraph_open') {
        const end = tokens.findIndex((candidate, position) => position > index && candidate.type === 'paragraph_close' && candidate.level === token.level);
        const paragraph = markdown.renderer.render(tokens.slice(index, end + 1), markdown.options, {}).trim();
        assert(html.includes(paragraph), `Lost paragraph in ${page.slug}`);
      }
    }
    assert(html.includes(`<title>${escapeHtml(page.seoTitle)}</title>`));
    for (const [, nav] of html.matchAll(/<nav class="sidebar-nav"[^>]*>([\s\S]*?)<\/nav>/g)) {
      const current = [...nav.matchAll(/<a href="([^"]+)"[^>]* aria-current="page"/g)];
      assert.deepEqual(current.map(match => match[1]), [guidePath]);
    }
    assert(html.includes(`<link rel="canonical" href="https://docs.plozz.app${pagePath(page.slug)}">`));
    assert(html.includes(`datetime="${state.pages[page.slug].updatedAt}"`));
    assert(html.indexOf('Last updated') > html.indexOf('<footer>'));
    assert.doesNotMatch(html, /id="freshness"|class="source-status"/);
    assert.match(html, /id="docs-search-dialog"[^>]+aria-label="Search documentation"/);
    assert.match(html, /id="docs-navigation-dialog"[^>]+aria-label="Browse guides"/);
    const resources = [...html.matchAll(/<\/nav><nav class="sidebar-resources" aria-label="Resources">([\s\S]*?)<\/nav>/g)];
    assert.equal(resources.length, 2, `Missing desktop/mobile resources in ${page.slug}`);
    for (const [, links] of resources) {
      assert.match(links, /href="https:\/\/plozz\.app\/formats"/);
      assert.match(links, /href="https:\/\/plozz\.app\/discord"><svg class="brand-icon" data-brand="discord"/);
      assert.match(links, /href="https:\/\/github\.com\/brandomoore\/Plozz"><svg class="brand-icon" data-brand="github"/);
      assert.equal([...links.matchAll(/class="brand-icon"[^>]+aria-hidden="true" focusable="false"/g)].length, 2);
    }
    if (page.platforms) {
      const labels = html.match(/<ul class="platform-labels"[^>]+>([\s\S]*?)<\/ul>/)?.[1];
      assert(labels, `Missing platform scope in ${page.slug}`);
      for (const platform of page.platforms) assert(labels.includes(escapeHtml(platform)));
    } else assert.doesNotMatch(html, /class="platform-labels"/);
    for (const id of diagramReferences(tokens)) {
      assert(html.includes(`data-diagram="${id}"`), `Missing diagram in ${page.slug}`);
      assert(entries.some(entry => entry.url.split('#')[0] === guidePath && entry.content.includes(diagramFor(id).caption)), `Unsearchable diagram in ${page.slug}`);
    }
  }
  const feedback = readFileSync(resolve(ROOT, 'dist/feedback-and-bugs/index.html'), 'utf8');
  const controls = readFileSync(resolve(ROOT, 'dist/platform-controls/index.html'), 'utf8');
  const fields = controls.match(/<dl class="field-reference">([\s\S]*?)<\/dl>/)[1];
  assert.deepEqual([...fields.matchAll(/<dt><strong>([^<]+)<\/strong><\/dt><dd>[^<]+<\/dd>/g)].map(m => m[1]),
    ['Network throughput', 'Buffer', 'Seekable', 'Playback cache']);
  assert.match(controls, /some software-decoded videos cannot use it\.<\/p>\s*<aside class="support-limit" role="note"><span class="callout-label">Live TV limit<\/span>Live TV needs an authorized, single-channel session; Multiview disables AirPlay and Picture in Picture\.<\/aside>/);
  assert.match(fields, /when shown, reports temporary use\/budget, not saved videos\./);
  assert.match(entries.find(entry => entry.url === '/platform-controls/#read-playback-information').content,
    /Network throughput measures transfer speed, not encoded bitrate\./);
  assert.match(feedback, /<ul class="service-options" role="list">/);
  const profiles = readFileSync(resolve(ROOT, 'dist/apple-tv-profiles/index.html'), 'utf8');
  assert.match(profiles, /class="doc-callout callout-important" role="note"/);
  assert.match(profiles, /class="procedure" role="list"/);
  assert.match(profiles, /class="settings-path">Settings &gt; Profiles/);
  assert(!home.includes('aria-current="page"'));
  assert(!home.includes('Install Plozz.'));
  assert.match(home, /id="get-started" href="\/getting-started\/"/);
  assert.match(home, /id="find-a-setting" href="\/getting-started\/#find-a-setting"/);
  const landing = home.match(/<article class="home-article">([\s\S]*?)<\/article>/)[1];
  assert.doesNotMatch(landing, /\/logo\.svg\b/);
  assert.match(landing, /id="all-guides"/);
  assert.doesNotMatch(landing, /<details\b/);
  const menus = [...home.matchAll(/<nav class="sidebar-nav"[^>]*>([\s\S]*?)<\/nav>/g)];
  assert.equal(menus.length, 2);
  for (const [, menu] of menus) {
    const setupLinks = menu.match(/<section class="nav-section nav-setup">([\s\S]*?)<\/section>/)[1];
    assert.doesNotMatch(setupLinks, /<details\b/);
    assert.deepEqual([...setupLinks.matchAll(/data-slug="([^"]+)"/g)].map(m => m[1]), pages.filter(p => p.section === 'Connect').map(p => p.slug));
    assert.deepEqual([...menu.matchAll(/<a href="([^"]+)"/g)].map(m => m[1]).sort(), pages.map(p => pagePath(p.slug)).sort());
  }
  const visible = landing.replace(/<a class="setup-bookmark"[^>]*>[^<]*<\/a>/g, '');
  const routes = [...visible.matchAll(/<a href="([^"]+)"/g)].map(m => m[1]);
  assert(routes.includes('/getting-started/') && routes.includes('https://plozz.app/formats') && routes.includes('/troubleshooting/'));
  const answers = routes.filter(href => href.includes('#'));
  assert(answers.some(href => href.startsWith('/troubleshooting/#')) && answers.some(href => !href.startsWith('/troubleshooting/#')));
  for (const href of answers) assert(indexedUrls.has(href), `Homepage answer does not reach a guide section: ${href}`);
  assert.equal(readFileSync(resolve(ROOT, 'source-state.json'), 'utf8'), before);
});
