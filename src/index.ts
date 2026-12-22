/**
 * Bryan for PXV — Static Website Content Validator & HTML Generator
 *
 * Validates `content/site.yaml` against `schemas/site-content.schema.json`
 * and renders static HTML to `docs/index.html` for GitHub Pages (`bryanforpxv.com`).
 */
export const PROJECT_SLUG = 'bryanforpxv';

export {
  DEFAULT_CONTENT_PATH,
  DEFAULT_HTML_OUT_PATH,
  DEFAULT_SCHEMA_PATH,
  escapeHtml,
  parseAndValidateSiteContent,
  renderInlineMarkdown,
  renderSiteHtml,
  type SiteContent,
  type SiteFooter,
  type SiteHeader,
  type SiteHero,
  type SiteMeta,
  type SiteOpenGraph,
  type SitePortrait,
  type SiteSection,
  type SnapshotItem,
} from './site-content.js';
