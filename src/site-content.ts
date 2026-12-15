import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Ajv, type ErrorObject } from 'ajv';
import addFormatsModule from 'ajv-formats';
import { parse as parseYaml } from 'yaml';

export interface SiteOpenGraph {
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface SiteMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  openGraph: SiteOpenGraph;
}

export interface SiteHeader {
  brandMark: string;
}

export interface SitePortrait {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SiteHero {
  title: string;
  office: string;
  lede: string;
  portrait: SitePortrait;
}

export interface SnapshotItem {
  label: string;
  value: string;
}

export interface SiteSection {
  id: string;
  navLabel?: string;
  eyebrow?: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SiteFooter {
  note?: string;
  disclaimer: string;
  backToTopLabel: string;
}

export interface SiteContent {
  meta: SiteMeta;
  header: SiteHeader;
  hero: SiteHero;
  snapshot: SnapshotItem[];
  sections: SiteSection[];
  footer: SiteFooter;
}

const MODULE_DIR = dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = resolve(MODULE_DIR, '..');
export const DEFAULT_SCHEMA_PATH = resolve(REPO_ROOT, 'schemas/site-content.schema.json');
export const DEFAULT_CONTENT_PATH = resolve(REPO_ROOT, 'content/site.yaml');
export const DEFAULT_HTML_OUT_PATH = resolve(REPO_ROOT, 'docs/index.html');
export const DEFAULT_DRIVE_SITE_DOC_ID = '14iTfrPzHOuEexUyiW4ZeF2EvpEAYGDi4XoZS7wZ3wuM';

/**
 * Extracts a YAML document from a raw `.yaml` file, a Google Drive `.md` / `gdocs`
 * export containing a fenced ``` ... ``` code block, or a Google Drive `.txt`
 * export containing Google Docs native code-block PUA markers (\uEC03 ... \uEC02).
 */
export function extractYamlFromText(rawText: string): string {
  const normalized = rawText
    .replace(/^\uFEFF/, '')
    .replace(/\r\n?/g, '\n')
    .replace(/\u00a0/g, ' ');

  let candidate = normalized;
  const fencedMatch = normalized.match(/```(?:ya?ml)?\s*\n([\s\S]*?)\n```/i);
  const gdocsTxtCodeMatch = normalized.match(/\uEC03([\s\S]*?)\uEC02/);

  if (fencedMatch && fencedMatch[1] !== undefined) {
    candidate = fencedMatch[1];
  } else if (gdocsTxtCodeMatch && gdocsTxtCodeMatch[1] !== undefined) {
    candidate = gdocsTxtCodeMatch[1];
  }

  // `gdocs readonly read` escapes leading `#` inside code blocks as `\#`.
  const unescapedComments = candidate.replace(/^(\s*)\\#/gm, '$1#');
  return `${unescapedComments.trim()}\n`;
}

function formatAjvErrors(errors: ErrorObject[] | null | undefined): string {
  if (!errors || errors.length === 0) {
    return 'Unknown schema validation failure.';
  }
  return errors
    .map((err) => {
      const path = err.instancePath ? err.instancePath.replace(/^\//, '').replace(/\//g, '.') : '(root)';
      return `  - ${path}: ${err.message ?? 'invalid value'}`;
    })
    .join('\n');
}

const FORBIDDEN_PHX_REGEX = /\bPHX\b/;

function collectPublicCopyViolations(content: SiteContent): string[] {
  const violations: string[] = [];
  const checkField = (fieldPath: string, text: string | undefined): void => {
    if (text && FORBIDDEN_PHX_REGEX.test(text)) {
      violations.push(
        `  - ${fieldPath}: contains "PHX" (use "PXV" or "Phoenixville" in public copy per campaign conventions).`
      );
    }
  };

  checkField('meta.title', content.meta.title);
  checkField('meta.description', content.meta.description);
  checkField('meta.openGraph.title', content.meta.openGraph.title);
  checkField('meta.openGraph.description', content.meta.openGraph.description);
  checkField('meta.openGraph.imageAlt', content.meta.openGraph.imageAlt);
  checkField('header.brandMark', content.header.brandMark);
  checkField('hero.title', content.hero.title);
  checkField('hero.office', content.hero.office);
  checkField('hero.lede', content.hero.lede);
  checkField('hero.portrait.alt', content.hero.portrait.alt);

  content.snapshot.forEach((item, index) => {
    checkField(`snapshot[${index}].label`, item.label);
    checkField(`snapshot[${index}].value`, item.value);
  });

  const seenSectionIds = new Set<string>();
  content.sections.forEach((section, sIdx) => {
    if (seenSectionIds.has(section.id)) {
      violations.push(`  - sections[${sIdx}].id: duplicate section id "${section.id}".`);
    }
    seenSectionIds.add(section.id);
    checkField(`sections[${sIdx}].navLabel`, section.navLabel);
    checkField(`sections[${sIdx}].eyebrow`, section.eyebrow);
    checkField(`sections[${sIdx}].title`, section.title);
    section.paragraphs.forEach((p, pIdx) => {
      checkField(`sections[${sIdx}].paragraphs[${pIdx}]`, p);
    });
    section.bullets?.forEach((b, bIdx) => {
      checkField(`sections[${sIdx}].bullets[${bIdx}]`, b);
    });
  });

  checkField('footer.note', content.footer.note);
  checkField('footer.disclaimer', content.footer.disclaimer);
  checkField('footer.backToTopLabel', content.footer.backToTopLabel);

  return violations;
}

/**
 * Parses and validates YAML text against `schemas/site-content.schema.json`
 * and campaign content conventions.
 */
export function parseAndValidateSiteContent(
  rawText: string,
  schemaPath: string = DEFAULT_SCHEMA_PATH
): SiteContent {
  const yamlSource = extractYamlFromText(rawText);
  const parsed: unknown = parseYaml(yamlSource);

  const schemaJson: unknown = JSON.parse(readFileSync(schemaPath, 'utf8'));
  const ajv = new Ajv({ allErrors: true, strict: false });
  const addFormats =
    typeof addFormatsModule === 'function'
      ? addFormatsModule
      : (addFormatsModule as { default: (instance: Ajv) => Ajv }).default;
  addFormats(ajv);

  const validate = ajv.compile<SiteContent>(schemaJson as Record<string, unknown>);
  if (!validate(parsed)) {
    throw new Error(`Site content failed schema validation:\n${formatAjvErrors(validate.errors)}`);
  }

  const copyViolations = collectPublicCopyViolations(parsed);
  if (copyViolations.length > 0) {
    throw new Error(`Site content failed campaign copy checks:\n${copyViolations.join('\n')}`);
  }

  return parsed;
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isSafeHref(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('/')
  );
}

/**
 * Escapes HTML and converts lightweight inline Markdown (`**bold**`, `*italic*`,
 * and `[label](url)`) into semantic HTML tags.
 */
export function renderInlineMarkdown(text: string): string {
  const tokenRegex = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let result = '';
  let lastIndex = 0;

  for (const match of text.matchAll(tokenRegex)) {
    const matchIndex = match.index ?? 0;
    result += escapeHtml(text.slice(lastIndex, matchIndex));

    const [, linkLabel, linkUrl, boldText, italicText] = match;
    if (linkLabel !== undefined && linkUrl !== undefined) {
      if (!isSafeHref(linkUrl)) {
        throw new Error(`Disallowed link URL in inline markdown: "${linkUrl}"`);
      }
      result += `<a href="${escapeHtml(linkUrl.trim())}">${escapeHtml(linkLabel)}</a>`;
    } else if (boldText !== undefined) {
      result += `<strong>${escapeHtml(boldText)}</strong>`;
    } else if (italicText !== undefined) {
      result += `<em>${escapeHtml(italicText)}</em>`;
    }

    lastIndex = matchIndex + match[0].length;
  }

  result += escapeHtml(text.slice(lastIndex));
  return result;
}

function indentBlock(text: string, spaces: number): string {
  const pad = ' '.repeat(spaces);
  return text
    .split('\n')
    .map((line) => (line.length > 0 ? `${pad}${line}` : line))
    .join('\n');
}

/**
 * Generates deterministic, accessible static HTML for `docs/index.html` from
 * validated `SiteContent`.
 */
export function renderSiteHtml(content: SiteContent): string {
  const navSections = content.sections.filter(
    (s): s is SiteSection & { navLabel: string } => typeof s.navLabel === 'string' && s.navLabel.length > 0
  );

  const navMarkup =
    navSections.length > 0
      ? [
          '          <nav class="site-nav" aria-label="Primary">',
          ...navSections.map(
            (s) =>
              `            <a class="nav-link" href="#${escapeHtml(s.id)}" id="nav-${escapeHtml(s.id)}">${escapeHtml(s.navLabel)}</a>`
          ),
          '          </nav>',
        ].join('\n')
      : '';

  const snapshotItemsMarkup = content.snapshot
    .map((item) =>
      [
        '            <div class="credential-item">',
        `              <dt>${escapeHtml(item.label)}</dt>`,
        `              <dd>${escapeHtml(item.value)}</dd>`,
        '            </div>',
      ].join('\n')
    )
    .join('\n');

  const sectionsMarkup = content.sections
    .map((section) => {
      const headingId = `${escapeHtml(section.id)}-heading`;
      const eyebrowLine = section.eyebrow
        ? `              <p class="eyebrow">${escapeHtml(section.eyebrow)}</p>\n`
        : '';

      const paragraphsMarkup = section.paragraphs
        .map((p) =>
          ['            <p>', indentBlock(renderInlineMarkdown(p.trim()), 14), '            </p>'].join('\n')
        )
        .join('\n');

      const bulletsMarkup =
        section.bullets && section.bullets.length > 0
          ? [
              '            <ul>',
              ...section.bullets.map((b) => `              <li>${renderInlineMarkdown(b.trim())}</li>`),
              '            </ul>',
            ].join('\n')
          : '';

      const proseInner = [paragraphsMarkup, bulletsMarkup].filter(Boolean).join('\n');

      return [
        `      <section class="section" id="${escapeHtml(section.id)}" aria-labelledby="${headingId}">`,
        '        <div class="container">',
        '          <div class="section-header">',
        '            <div>',
        `${eyebrowLine}              <h2 class="section-title" id="${headingId}">${escapeHtml(section.title)}</h2>`,
        '            </div>',
        '          </div>',
        '',
        '          <div class="prose">',
        proseInner,
        '          </div>',
        '        </div>',
        '      </section>',
      ].join('\n');
    })
    .join('\n\n');

  const footerNoteMarkup = content.footer.note
    ? [
        '        <div class="footer-note-box">',
        indentBlock(renderInlineMarkdown(content.footer.note.trim()), 10),
        '        </div>',
        '',
      ].join('\n')
    : '';

  return [
    '<!doctype html>',
    '<!-- Generated from content/site.yaml — edit content/site.yaml (or sync from Google Drive "Site content") and run `npm run build:site`. -->',
    '<html lang="en">',
    '  <head>',
    '    <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-T66B8KTR"></script>',
    '    <script>',
    '      window.dataLayer = window.dataLayer || [];',
    '      function gtag(){dataLayer.push(arguments);}',
    "      gtag('js', new Date());",
    '    </script>',
    '    <meta charset="utf-8" />',
    '    <meta name="viewport" content="width=device-width, initial-scale=1" />',
    `    <title>${escapeHtml(content.meta.title)}</title>`,
    '    <meta',
    '      name="description"',
    `      content="${escapeHtml(content.meta.description.trim())}"`,
    '    />',
    `    <link rel="canonical" href="${escapeHtml(content.meta.canonicalUrl)}" />`,
    '    <link rel="icon" href="./favicon.svg" type="image/svg+xml" />',
    '',
    '    <!-- Open Graph & Social Card -->',
    '    <meta property="og:type" content="website" />',
    `    <meta property="og:url" content="${escapeHtml(content.meta.canonicalUrl)}" />`,
    '    <meta',
    '      property="og:title"',
    `      content="${escapeHtml(content.meta.openGraph.title)}"`,
    '    />',
    '    <meta',
    '      property="og:description"',
    `      content="${escapeHtml(content.meta.openGraph.description.trim())}"`,
    '    />',
    '    <meta',
    '      property="og:image"',
    `      content="${escapeHtml(content.meta.openGraph.imageUrl)}"`,
    '    />',
    '    <meta',
    '      property="og:image:alt"',
    `      content="${escapeHtml(content.meta.openGraph.imageAlt)}"`,
    '    />',
    '    <meta name="twitter:card" content="summary_large_image" />',
    '    <meta',
    '      name="twitter:image"',
    `      content="${escapeHtml(content.meta.openGraph.imageUrl)}"`,
    '    />',
    '',
    '    <!-- Typography -->',
    '    <link rel="preconnect" href="https://fonts.googleapis.com" />',
    '    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />',
    '    <link',
    '      href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;0,6..72,700;1,6..72,400&family=Source+Sans+3:wght@400;600;700&display=swap"',
    '      rel="stylesheet"',
    '    />',
    '',
    '    <link rel="stylesheet" href="./styles.css" />',
    '  </head>',
    '  <body>',
    '    <a class="skip-link" href="#main-content" id="skip-to-main">Skip to main content</a>',
    '',
    '    <header class="site-header" id="top">',
    '      <div class="container">',
    '        <div class="header-bar">',
    '          <a class="brand-mark" href="#top" id="brand-home-link">',
    `            ${escapeHtml(content.header.brandMark)}`,
    '          </a>',
    ...(navMarkup ? [navMarkup] : []),
    '        </div>',
    '',
    '        <div class="hero-grid">',
    '          <div class="hero-copy">',
    `            <h1 class="hero-title">${escapeHtml(content.hero.title)}</h1>`,
    '            <p class="hero-office">',
    `              ${escapeHtml(content.hero.office)}`,
    '            </p>',
    '            <p class="hero-lede">',
    indentBlock(renderInlineMarkdown(content.hero.lede.trim()), 14),
    '            </p>',
    '          </div>',
    '',
    '          <figure class="hero-portrait">',
    '            <img',
    `              src="${escapeHtml(content.hero.portrait.src)}"`,
    `              alt="${escapeHtml(content.hero.portrait.alt)}"`,
    `              width="${content.hero.portrait.width}"`,
    `              height="${content.hero.portrait.height}"`,
    '              fetchpriority="high"',
    '            />',
    '          </figure>',
    '        </div>',
    '      </div>',
    '    </header>',
    '',
    '    <main id="main-content">',
    '      <!-- Quick-Scan Candidate Snapshot -->',
    '      <div class="snapshot-band">',
    '        <div class="container">',
    '          <dl class="credential-card" aria-label="Candidate snapshot">',
    snapshotItemsMarkup,
    '          </dl>',
    '        </div>',
    '      </div>',
    '',
    sectionsMarkup,
    '    </main>',
    '',
    '    <footer class="site-footer">',
    '      <div class="container">',
    ...(footerNoteMarkup ? [footerNoteMarkup] : []),
    '        <div class="footer-bottom">',
    '          <div>',
    `            ${escapeHtml(content.footer.disclaimer)}`,
    '          </div>',
    '          <div class="footer-links">',
    `            <a href="#top" id="footer-back-to-top">${escapeHtml(content.footer.backToTopLabel)}</a>`,
    '          </div>',
    '        </div>',
    '      </div>',
    '    </footer>',
    '',
    '    <script src="./main.js" defer></script>',
    '  </body>',
    '</html>',
    '',
  ].join('\n');
}
