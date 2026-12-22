import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  DEFAULT_CONTENT_PATH,
  DEFAULT_HTML_OUT_PATH,
  DEFAULT_SCHEMA_PATH,
  parseAndValidateSiteContent,
  renderSiteHtml,
} from './site-content.js';

function printUsage(): void {
  console.log(`Usage:
  node build/cli.js validate [input-yaml]
  node build/cli.js render [--in <content.yaml>] [--out <docs/index.html>] [--check]
`);
}

function getFlagValue(args: string[], flag: string): string | undefined {
  const idx = args.indexOf(flag);
  if (idx === -1) {
    return undefined;
  }
  const value = args[idx + 1];
  if (!value || value.startsWith('--')) {
    throw new Error(`Missing value for flag ${flag}`);
  }
  return value;
}

function run(): void {
  const [, , command, ...rest] = process.argv;

  if (!command || command === '--help' || command === '-h') {
    printUsage();
    return;
  }

  if (command === 'validate') {
    const targetPath = rest[0] ? resolve(rest[0]) : DEFAULT_CONTENT_PATH;
    const raw = readFileSync(targetPath, 'utf8');
    const content = parseAndValidateSiteContent(raw, DEFAULT_SCHEMA_PATH);
    console.log(
      `Validated ${targetPath} (${content.snapshot.length} snapshot items, ${content.sections.length} section(s)).`
    );
    return;
  }

  if (command === 'render') {
    const inPath = resolve(getFlagValue(rest, '--in') ?? DEFAULT_CONTENT_PATH);
    const outPath = resolve(getFlagValue(rest, '--out') ?? DEFAULT_HTML_OUT_PATH);
    const checkOnly = rest.includes('--check');

    const raw = readFileSync(inPath, 'utf8');
    const content = parseAndValidateSiteContent(raw, DEFAULT_SCHEMA_PATH);
    const html = renderSiteHtml(content);

    if (checkOnly) {
      const currentHtml = readFileSync(outPath, 'utf8');
      if (currentHtml !== html) {
        throw new Error(
          `${outPath} is out of sync with ${inPath}. Run \`npm run build:site\` to regenerate.`
        );
      }
      console.log(`${outPath} is up to date with ${inPath}.`);
      return;
    }

    writeFileSync(outPath, html, 'utf8');
    console.log(`Rendered ${outPath} from ${inPath}.`);
    return;
  }

  throw new Error(`Unknown command "${command}". Run with --help for usage.`);
}

try {
  run();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(message);
  process.exitCode = 1;
}
