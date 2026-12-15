/**
 * Bryan for PXV — Technical Campaign Support & Website Content Pipeline
 *
 * - Strategy, research, policy, and progressive bio tiers (`01`–`04`) live strictly in Google Drive.
 * - Website page copy is collaborated on as schema-backed YAML in Google Drive (`Site content`),
 *   published to `content/site.yaml`, validated against `schemas/site-content.schema.json`,
 *   and compiled into static HTML (`docs/index.html`).
 */
export const PROJECT_SLUG = 'bryanforpxv';

export {
  DEFAULT_CONTENT_PATH,
  DEFAULT_DRIVE_SITE_DOC_ID,
  DEFAULT_HTML_OUT_PATH,
  DEFAULT_SCHEMA_PATH,
  escapeHtml,
  extractYamlFromText,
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
