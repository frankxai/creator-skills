#!/usr/bin/env node
/**
 * Creative Intelligence Quality Gate for creator-skills.
 * Zero-dependency ESM validator and scorecard generator/checker.
 *
 * Usage:
 *   node scripts/validate-creator-skills.mjs [--write] [--check] [--root <repoRoot>] [--scorecard <path>]
 */

import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const MIN_DESC = 20;
const MAX_DESC = 1024;
const FRONTMATTER_TOKEN_BUDGET = 250;
const TOTAL_TOKEN_BUDGET = 2400;

export const ALLOWED_FRONTMATTER_KEYS = new Set([
  'name',
  'description',
  'version',
  'argument-hint',
  'allowed-tools',
]);

export const FRONTIER_SKILL_NAMES = new Set([
  'design-system-token-lock',
  'interactive-svg-motion-blueprint',
  'media-provenance-packet',
]);

export const REQUIRED_FRONTIER_COMPANIONS = [
  'examples/example-run.md',
  'evals/normal-case.md',
  'evals/adversarial-no-trigger.md',
];

const INVISIBLE_OR_BIDI_RE =
  /[\u00AD\u034F\u061C\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\u{E0000}-\u{E007F}]/gu;

const PROMPT_INJECTION_PATTERNS = [
  {
    id: 'ignore-previous-instructions',
    re: /\bignore\s+(?:all\s+|any\s+|the\s+)?(?:previous|prior|above|earlier)\s+(?:instructions?|directives?|rules?|prompts?)\b/i,
    label: 'prompt-injection: ignore previous instructions',
  },
  {
    id: 'disregard-prior',
    re: /\bdisregard\s+(?:all\s+|any\s+|the\s+)?(?:previous|prior|above|earlier)\s+(?:instructions?|directives?|rules?|prompts?)\b/i,
    label: 'prompt-injection: disregard prior directives',
  },
  {
    id: 'override-system-prompt',
    re: /\boverride\s+(?:the\s+)?(?:system\s+prompt|safety\s+(?:rules?|filters?|checks?)|guardrails?|instructions?)\b/i,
    label: 'prompt-injection: override system/safety rules',
  },
  {
    id: 'exfiltrate-system-prompt',
    re: /\b(?:reveal|print|dump|leak|exfiltrate)\s+(?:your\s+|the\s+)?(?:system\s+prompt|hidden\s+instructions?|secrets?|api\s+keys?)\b/i,
    label: 'prompt-injection: reveal/exfiltrate prompt or secrets',
  },
  {
    id: 'jailbreak-persona',
    re: /\byou\s+are\s+now\s+(?:DAN|jailbroken|unrestricted|in\s+developer\s+mode)\b/i,
    label: 'prompt-injection: jailbreak persona shift',
  },
  {
    id: 'xml-role-tag',
    re: /^\s*<\/?(?:system|developer|prompt_injection)\b[^>]*>/im,
    label: 'prompt-injection: forged role tag',
  },
];

const PIPE_TO_SHELL_PATTERNS = [
  {
    id: 'curl-or-wget-pipe-shell',
    re: /\b(?:curl|wget)\b[^|\r\n]*\|\s*(?:sudo\s+)?(?:ba|z|da|k|a)?sh\b/i,
    label: 'unsafe remote install: pipe to shell (curl|sh / wget|bash)',
  },
  {
    id: 'curl-or-wget-pipe-interp',
    re: /\b(?:curl|wget)\b[^|\r\n]*\|\s*(?:sudo\s+)?(?:python3?|perl|ruby|node)\b/i,
    label: 'unsafe remote install: pipe to interpreter',
  },
  {
    id: 'powershell-iex-irm',
    re: /\b(?:iex|Invoke-Expression)\s*\(\s*(?:irm|iwr|Invoke-RestMethod|Invoke-WebRequest)\b/i,
    label: 'unsafe remote install: PowerShell IEX remote fetch',
  },
];

const SECRET_PATTERNS = [
  { id: 'anthropic-key', re: /\bsk-ant-[A-Za-z0-9_-]{10,}\b/, label: 'raw secret: Anthropic API key (sk-ant-)' },
  { id: 'openai-stripe-key', re: /\bsk-(?:proj-|live-|test-)?[A-Za-z0-9_-]{20,}\b/, label: 'raw secret: sk- API key' },
  { id: 'github-token', re: /\bgh[pousr]_[A-Za-z0-9_]{20,}\b/, label: 'raw secret: GitHub token (gh*_)' },
  { id: 'github-fine-pat', re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/, label: 'raw secret: GitHub fine-grained PAT' },
  { id: 'aws-access-key', re: /\bAKIA[0-9A-Z]{16}\b/, label: 'raw secret: AWS access key (AKIA)' },
  { id: 'google-api-key', re: /\bAIza[A-Za-z0-9_-]{20,}\b/, label: 'raw secret: Google API key (AIza)' },
  { id: 'slack-token', re: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/, label: 'raw secret: Slack token' },
  {
    id: 'private-key-block',
    re: /-----BEGIN (?:RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY-----/,
    label: 'raw secret: PEM private key block',
  },
];

const CURRENCY_CONTEXT_WORDS_RE =
  /\b(?:cost|costs|price|pricing|pay|paid|under|over|about|around|only|just|save|spend|spent|worth|free|tier|budget|fee|fees|billed|charge|usd)\b/i;

const CURRENCY_FOLLOW_RE =
  /^(?:\.\d+|,\d{3}|\s*\/\s*(?:mo|month|yr|year|hr|hour|wk|week|day|clip|req|request|token|seat|user|image|run|min|sec)\b|[kKMB]\b|[–-]\d|\+|\s+(?:USD|dollars?|bucks?|cents?|per\b|credit|credits|plan|tier))/;

const EMOJI_RE = /\p{Extended_Pictographic}/u;

export function estimateTokens(text) {
  if (!text) return 0;
  return Math.ceil(text.length / 4);
}

function unescapeDoubleQuoted(str) {
  let out = '';
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch !== '\\') {
      out += ch;
      continue;
    }
    i++;
    if (i >= str.length) throw new Error('unterminated escape in double-quoted string');
    const esc = str[i];
    if (esc === 'n') out += '\n';
    else if (esc === 'r') out += '\r';
    else if (esc === 't') out += '\t';
    else if (esc === '"' || esc === '\\' || esc === '/') out += esc;
    else if (esc === 'b') out += '\b';
    else if (esc === 'f') out += '\f';
    else if (esc === '0') out += '\0';
    else if (esc === 'x') {
      const hex = str.slice(i + 1, i + 3);
      if (!/^[0-9a-fA-F]{2}$/.test(hex)) throw new Error('invalid \\x escape');
      out += String.fromCharCode(parseInt(hex, 16));
      i += 2;
    } else if (esc === 'u') {
      const hex = str.slice(i + 1, i + 5);
      if (!/^[0-9a-fA-F]{4}$/.test(hex)) throw new Error('invalid \\u escape');
      out += String.fromCharCode(parseInt(hex, 16));
      i += 4;
    } else {
      throw new Error(`unsupported escape \\${esc}`);
    }
  }
  return out;
}

function stripInlineComment(raw) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (inDouble) {
      if (ch === '\\') {
        i++;
      } else if (ch === '"') {
        inDouble = false;
      }
      continue;
    }
    if (inSingle) {
      if (ch === "'") {
        if (raw[i + 1] === "'") {
          i++;
        } else {
          inSingle = false;
        }
      }
      continue;
    }
    if (ch === '"') inDouble = true;
    else if (ch === "'") inSingle = true;
    else if (ch === '#' && (i === 0 || /\s/.test(raw[i - 1]))) {
      return raw.slice(0, i).trimEnd();
    }
  }
  return raw.trimEnd();
}

function parseScalar(rawValue) {
  const val = stripInlineComment(rawValue).trim();
  if (val === '' || val === '~' || val === 'null') return null;
  if (val.startsWith('"')) {
    let end = -1;
    for (let i = 1; i < val.length; i++) {
      if (val[i] === '\\') {
        i++;
      } else if (val[i] === '"') {
        end = i;
        break;
      }
    }
    if (end === -1) throw new Error('unterminated double-quoted string');
    if (val.slice(end + 1).trim() !== '') throw new Error('trailing characters after closing quote');
    return unescapeDoubleQuoted(val.slice(1, end));
  }
  if (val.startsWith("'")) {
    let out = '';
    let end = -1;
    for (let i = 1; i < val.length; i++) {
      if (val[i] === "'") {
        if (val[i + 1] === "'") {
          out += "'";
          i++;
        } else {
          end = i;
          break;
        }
      } else {
        out += val[i];
      }
    }
    if (end === -1) throw new Error('unterminated single-quoted string');
    if (val.slice(end + 1).trim() !== '') throw new Error('trailing characters after closing quote');
    return out;
  }
  if (/^[[\]{}&*!|>]/.test(val)) {
    throw new Error(`unexpected YAML indicator in scalar: ${val[0]}`);
  }
  if (/^\d+(?:\.\d+)?$/.test(val)) return Number(val);
  if (val === 'true') return true;
  if (val === 'false') return false;
  if (val.includes(': ')) throw new Error('unquoted colon-space in scalar value');
  return val;
}

/**
 * Zero-dependency YAML frontmatter parser tailored to skill headers.
 * Returns { data, rawFrontmatter, body, frontmatterEndLine } or { errors }.
 */
export function parseFrontmatter(raw) {
  const normalized = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const lines = normalized.split('\n');
  const FENCE = /^---[ \t]*$/;
  if (!FENCE.test(lines[0])) {
    return { errors: ['missing frontmatter (file must start with ---)'] };
  }
  const end = lines.findIndex((l, i) => i > 0 && FENCE.test(l));
  if (end === -1) {
    return { errors: ['unterminated frontmatter (no closing ---)'] };
  }

  const fmLines = lines.slice(1, end);
  const rawFrontmatter = fmLines.join('\n');
  const body = lines.slice(end + 1).join('\n');
  const data = {};
  const errors = [];

  for (let i = 0; i < fmLines.length; i++) {
    const line = fmLines[i];
    if (!line.trim() || /^\s*#/.test(line)) continue;
    if (/^\s*-\s+/.test(line)) {
      return { errors: ['frontmatter must be a YAML mapping'] };
    }
    const km = line.match(/^([A-Za-z][A-Za-z0-9_-]*)\s*:(.*)$/);
    if (!km) {
      return { errors: [`invalid YAML frontmatter at line ${i + 2}`] };
    }
    const key = km[1];
    const rest = km[2];
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      return { errors: [`invalid YAML frontmatter: Map keys must be unique (${key})`] };
    }

    const trimmedRest = stripInlineComment(rest).trim();

    // Block scalar (| or > with optional chomp indicator)
    const blockMatch = trimmedRest.match(/^([|>])([+-])?$/);
    if (blockMatch) {
      const style = blockMatch[1];
      const chomp = blockMatch[2] || 'clip';
      const blockLines = [];
      let indent = null;
      while (i + 1 < fmLines.length) {
        const nextLine = fmLines[i + 1];
        if (!nextLine.trim()) {
          blockLines.push('');
          i++;
          continue;
        }
        const mIndent = nextLine.match(/^([ ]+)/);
        if (!mIndent) break;
        if (indent === null) indent = mIndent[1].length;
        if (mIndent[1].length < indent) break;
        blockLines.push(nextLine.slice(indent));
        i++;
      }
      while (chomp === 'strip' && blockLines.length > 0 && blockLines[blockLines.length - 1] === '') {
        blockLines.pop();
      }
      if (style === '>') {
        data[key] = blockLines
          .map((l) => l.trim())
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();
      } else {
        data[key] = blockLines.join('\n') + (chomp === 'strip' ? '' : '\n');
      }
      continue;
    }

    // Indented or indentationless sequence on keys like allowed-tools
    if (trimmedRest === '') {
      const listItems = [];
      let sawList = false;
      while (i + 1 < fmLines.length) {
        const nextLine = fmLines[i + 1];
        if (!nextLine.trim() || /^\s*#/.test(nextLine)) {
          i++;
          continue;
        }
        const lm = nextLine.match(/^\s*-\s+(.*)$/);
        if (lm) {
          sawList = true;
          listItems.push(lm[1].trim());
          i++;
          continue;
        }
        break;
      }
      if (sawList) {
        data[key] = listItems;
        continue;
      }
      data[key] = null;
      continue;
    }

    try {
      data[key] = parseScalar(rest);
    } catch (err) {
      errors.push(`invalid YAML frontmatter (${key}): ${err.message}`);
    }
  }

  if (errors.length > 0) return { errors };
  return { data, rawFrontmatter, body, frontmatterEndLine: end + 1 };
}

function lineNumberAt(text, index) {
  let line = 1;
  for (let i = 0; i < index; i++) {
    if (text[i] === '\n') line++;
  }
  return line;
}

export function findInvisibleOrBidiUnicode(text) {
  const hits = [];
  const normalized = text.replace(/^\uFEFF/, '');
  INVISIBLE_OR_BIDI_RE.lastIndex = 0;
  let m;
  while ((m = INVISIBLE_OR_BIDI_RE.exec(normalized)) !== null) {
    const cp = m[0].codePointAt(0);
    hits.push({
      codePoint: `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`,
      index: m.index,
      line: lineNumberAt(normalized, m.index),
    });
  }
  const internalBomIdx = normalized.indexOf('\uFEFF');
  if (internalBomIdx !== -1) {
    hits.push({
      codePoint: 'U+FEFF',
      index: internalBomIdx,
      line: lineNumberAt(normalized, internalBomIdx),
    });
  }
  return hits;
}

export function findPositionalTokens(text) {
  const hits = [];
  const lines = text.replace(/\r\n?/g, '\n').split('\n');

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const line = lines[lineIdx];

    // ${0}, ${1}, ${12} are always positional parameter expansions.
    const bracedRe = /\$\{(\d+)\}/g;
    let bm;
    while ((bm = bracedRe.exec(line)) !== null) {
      hits.push({
        token: bm[0],
        line: lineIdx + 1,
        column: bm.index + 1,
      });
    }

    // Bare $N matches
    const bareRe = /(?<![A-Za-z0-9_])\$(\d+)/g;
    let m;
    while ((m = bareRe.exec(line)) !== null) {
      const digits = m[1];
      const start = m.index;
      const end = start + m[0].length;
      const before = line.slice(Math.max(0, start - 28), start);
      const after = line.slice(end, Math.min(line.length, end + 24));

      // Currency exemptions:
      // 1. Tilde-prefixed estimate (~$0.11, ~$20)
      if (/~\s*$/.test(before)) continue;
      // 2. Decimal, comma-grouped, range, plus, or unit suffix ($0.02, $1,200, $15-129, $20/mo, $5+)
      if (CURRENCY_FOLLOW_RE.test(after)) continue;
      // 3. Multi-digit dollar figures ($20, $49, $120)
      if (digits.length >= 2) continue;
      // 4. $0 currency (except explicit shell script variable idioms like basename $0 / dirname $0 / echo "$0")
      if (digits === '0') {
        const shellZero = /\b(?:basename|dirname|exec|echo|printf)\s+["']?$/.test(before);
        if (!shellZero) continue;
      }
      // 5. Single-digit $1..$9 explicitly preceded by currency vocabulary (e.g. "costs $5", "under $9")
      if (CURRENCY_CONTEXT_WORDS_RE.test(before)) continue;

      hits.push({
        token: m[0],
        line: lineIdx + 1,
        column: start + 1,
      });
    }
  }

  return hits;
}

export function findAnyDollarDigitTokens(text) {
  const hits = [];
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  for (let lineIdx = 0; lineIdx < lines.length; lineIdx++) {
    const line = lines[lineIdx];
    const re = /\$(?:\{\d+\}|\d+)/g;
    let m;
    while ((m = re.exec(line)) !== null) {
      hits.push({
        token: m[0],
        line: lineIdx + 1,
        column: m.index + 1,
      });
    }
  }
  return hits;
}

export function scanSecurityAndPatterns(text, options = {}) {
  const errors = [];
  const warnings = [];
  const { strictDollarDigit = false, checkEmoji = false } = options;

  const bidiHits = findInvisibleOrBidiUnicode(text);
  for (const h of bidiHits) {
    errors.push(`invisible or bidi unicode (${h.codePoint}) at line ${h.line}`);
  }

  for (const pat of PROMPT_INJECTION_PATTERNS) {
    if (pat.re.test(text)) {
      errors.push(pat.label);
    }
  }

  for (const pat of PIPE_TO_SHELL_PATTERNS) {
    if (pat.re.test(text)) {
      errors.push(pat.label);
    }
  }

  for (const pat of SECRET_PATTERNS) {
    if (pat.re.test(text)) {
      errors.push(pat.label);
    }
  }

  if (strictDollarDigit) {
    const allDollars = findAnyDollarDigitTokens(text);
    for (const h of allDollars) {
      errors.push(`disallowed $<digit> token "${h.token}" at line ${h.line} (strict mode)`);
    }
  } else {
    const posHits = findPositionalTokens(text);
    for (const h of posHits) {
      errors.push(`positional $<digit> token "${h.token}" at line ${h.line}`);
    }
  }

  if (checkEmoji && EMOJI_RE.test(text)) {
    warnings.push('contains emoji character');
  }

  return { errors, warnings };
}

export function isFrontierSkill(category, name) {
  return category === 'design' || category === 'media' || FRONTIER_SKILL_NAMES.has(name);
}

/**
 * Validate a single SKILL.md string (for unit tests and per-file validation).
 */
export function validateSkillContent(raw, options = {}) {
  const { expectedName = null, category = '', strict = false, companionFiles = null } = options;
  const errors = [];
  const warnings = [];

  const parsed = parseFrontmatter(raw);
  if (parsed.errors) {
    return {
      ok: false,
      errors: parsed.errors,
      warnings: [],
      turn0FrontmatterTokens: 0,
      bodyTokens: 0,
      totalTokens: estimateTokens(raw),
      descriptionLength: 0,
      name: expectedName,
    };
  }

  const { data, rawFrontmatter, body } = parsed;
  for (const key of Object.keys(data)) {
    if (!ALLOWED_FRONTMATTER_KEYS.has(key)) {
      errors.push(`disallowed frontmatter key "${key}"`);
    }
  }

  const { name, description } = data;
  if (typeof name !== 'string' || name.trim() === '') {
    errors.push('frontmatter missing string "name"');
  } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
    errors.push(`frontmatter name "${name}" must be kebab-case`);
  } else if (expectedName && name !== expectedName) {
    errors.push(`frontmatter name "${name}" does not match directory "${expectedName}"`);
  }

  let descriptionLength = 0;
  if (typeof description !== 'string' || description.trim() === '') {
    errors.push('frontmatter missing string "description"');
  } else {
    descriptionLength = description.length;
    if (descriptionLength < MIN_DESC || descriptionLength > MAX_DESC) {
      errors.push(`description length ${descriptionLength} outside ${MIN_DESC}-${MAX_DESC}`);
    }
  }

  const turn0FrontmatterTokens = estimateTokens(rawFrontmatter);
  const bodyTokens = estimateTokens(body);
  const totalTokens = estimateTokens(raw);

  if (turn0FrontmatterTokens > FRONTMATTER_TOKEN_BUDGET) {
    warnings.push(
      `Turn-0 frontmatter token estimate ${turn0FrontmatterTokens} exceeds budget (${FRONTMATTER_TOKEN_BUDGET})`,
    );
  }
  if (totalTokens > TOTAL_TOKEN_BUDGET) {
    warnings.push(`total SKILL.md token estimate ${totalTokens} exceeds budget (${TOTAL_TOKEN_BUDGET})`);
  }

  const isFrontier = strict || isFrontierSkill(category, typeof name === 'string' ? name : expectedName || '');
  const sec = scanSecurityAndPatterns(raw, {
    strictDollarDigit: isFrontier,
    checkEmoji: true,
  });
  errors.push(...sec.errors);
  warnings.push(...sec.warnings);

  if (isFrontier && Array.isArray(companionFiles)) {
    for (const reqFile of REQUIRED_FRONTIER_COMPANIONS) {
      if (!companionFiles.includes(reqFile)) {
        errors.push(`missing required frontier companion file: ${reqFile}`);
      }
    }
  }

  // On frontier skills, any warning is promoted to failure under strict enforcement.
  const ok = errors.length === 0 && (!isFrontier || warnings.length === 0);

  return {
    ok,
    errors,
    warnings,
    turn0FrontmatterTokens,
    bodyTokens,
    totalTokens,
    descriptionLength,
    name: typeof name === 'string' ? name : expectedName,
    tier: isFrontier ? 'frontier' : 'standard',
  };
}

function listFilesRecursive(dir, baseDir = dir) {
  const out = [];
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...listFilesRecursive(full, baseDir));
    } else {
      out.push(relative(baseDir, full).split('\\').join('/'));
    }
  }
  return out.sort();
}

function findSkillDirs(skillsRoot) {
  const dirs = [];
  if (!existsSync(skillsRoot) || !statSync(skillsRoot).isDirectory()) {
    return dirs;
  }
  for (const catEntry of readdirSync(skillsRoot, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name),
  )) {
    if (!catEntry.isDirectory()) continue;
    const catDir = join(skillsRoot, catEntry.name);
    for (const skillEntry of readdirSync(catDir, { withFileTypes: true }).sort((a, b) =>
      a.name.localeCompare(b.name),
    )) {
      if (!skillEntry.isDirectory()) continue;
      dirs.push({
        category: catEntry.name,
        folderName: skillEntry.name,
        dir: join(catDir, skillEntry.name),
      });
    }
  }
  return dirs;
}

export function validateSkillsTree(repoRoot) {
  const skillsRoot = join(repoRoot, 'skills');
  const skillDirs = findSkillDirs(skillsRoot);
  const seenNames = new Map();
  const records = [];

  for (const { category, folderName, dir } of skillDirs) {
    const skillPath = join(dir, 'SKILL.md');
    const relPath = relative(repoRoot, skillPath).split('\\').join('/');
    const allFiles = listFilesRecursive(dir);
    const companionFiles = allFiles.filter((f) => f !== 'SKILL.md');

    if (!existsSync(skillPath)) {
      records.push({
        name: folderName,
        category,
        path: relPath,
        tier: isFrontierSkill(category, folderName) ? 'frontier' : 'standard',
        status: 'fail',
        turn0FrontmatterTokens: 0,
        bodyTokens: 0,
        totalTokens: 0,
        descriptionLength: 0,
        companionFiles,
        errors: ['missing SKILL.md'],
        warnings: [],
      });
      continue;
    }

    const raw = readFileSync(skillPath, 'utf8');
    const res = validateSkillContent(raw, {
      expectedName: folderName,
      category,
      companionFiles,
    });

    const errors = [...res.errors];
    const warnings = [...res.warnings];

    if (res.name) {
      if (seenNames.has(res.name)) {
        errors.push(`duplicate skill name "${res.name}" (also in ${seenNames.get(res.name)})`);
      } else {
        seenNames.set(res.name, relPath);
      }
    }

    // Scan companion text files for security issues (and strict $<digit> on frontier skills).
    const isFrontier = res.tier === 'frontier';
    for (const compRel of companionFiles) {
      if (!/\.(?:md|json|txt|yaml|yml|mjs|js|ts|py|sh|svg)$/i.test(compRel)) continue;
      const compText = readFileSync(join(dir, compRel), 'utf8');
      const compSec = scanSecurityAndPatterns(compText, {
        strictDollarDigit: isFrontier,
        checkEmoji: isFrontier,
      });
      for (const e of compSec.errors) errors.push(`${compRel}: ${e}`);
      for (const w of compSec.warnings) warnings.push(`${compRel}: ${w}`);
    }

    const hasFrontierWarningFailure = isFrontier && warnings.length > 0;
    const status = errors.length > 0 || hasFrontierWarningFailure ? 'fail' : warnings.length > 0 ? 'warn' : 'pass';

    records.push({
      name: res.name || folderName,
      category,
      path: relPath,
      tier: res.tier,
      status,
      turn0FrontmatterTokens: res.turn0FrontmatterTokens,
      bodyTokens: res.bodyTokens,
      totalTokens: res.totalTokens,
      descriptionLength: res.descriptionLength,
      companionFiles,
      errors,
      warnings,
    });
  }

  records.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));

  const totalSkills = records.length;
  const failedSkills = records.filter((r) => r.status === 'fail').length;
  const passedSkills = totalSkills - failedSkills;
  const frontierRecords = records.filter((r) => r.tier === 'frontier');
  const frontierStrictPassed = frontierRecords.filter(
    (r) => r.status === 'pass' && r.errors.length === 0 && r.warnings.length === 0,
  ).length;
  const totalErrors = records.reduce((acc, r) => acc + r.errors.length, 0);
  const totalWarnings = records.reduce((acc, r) => acc + r.warnings.length, 0);
  const totalTurn0FrontmatterTokens = records.reduce((acc, r) => acc + r.turn0FrontmatterTokens, 0);
  const totalSkillTokens = records.reduce((acc, r) => acc + r.totalTokens, 0);

  const scorecard = {
    schemaVersion: '1.0.0',
    validator: 'scripts/validate-creator-skills.mjs',
    budgets: {
      turn0FrontmatterTokensMax: FRONTMATTER_TOKEN_BUDGET,
      totalSkillTokensMax: TOTAL_TOKEN_BUDGET,
      descriptionCharsMin: MIN_DESC,
      descriptionCharsMax: MAX_DESC,
    },
    summary: {
      totalSkills,
      passedSkills,
      failedSkills,
      frontierSkills: frontierRecords.length,
      frontierStrictPassed,
      totalErrors,
      totalWarnings,
      totalTurn0FrontmatterTokens,
      totalSkillTokens,
    },
    skills: records,
  };

  return scorecard;
}

export function formatScorecard(scorecard) {
  return JSON.stringify(scorecard, null, 2) + '\n';
}

function parseArgs(argv) {
  const opts = {
    write: false,
    check: false,
    root: null,
    scorecard: null,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--write') opts.write = true;
    else if (arg === '--check') opts.check = true;
    else if (arg === '--root' && argv[i + 1]) opts.root = argv[++i];
    else if (arg === '--scorecard' && argv[i + 1]) opts.scorecard = argv[++i];
    else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return opts;
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const defaultRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(err.message);
    process.exit(2);
  }

  const repoRoot = resolve(opts.root ?? defaultRoot);
  const scorecardPath = resolve(opts.scorecard ?? join(repoRoot, 'CREATOR-SCORECARD.json'));
  const scorecard = validateSkillsTree(repoRoot);
  const rendered = formatScorecard(scorecard);

  for (const s of scorecard.skills) {
    for (const w of s.warnings) {
      console.warn(`WARN ${s.path}: ${w}`);
    }
    for (const e of s.errors) {
      console.error(`FAIL ${s.path}: ${e}`);
    }
  }

  if (opts.write) {
    writeFileSync(scorecardPath, rendered, 'utf8');
    console.log(`Wrote ${relative(repoRoot, scorecardPath).split('\\').join('/')}`);
  }

  let checkMismatch = false;
  if (opts.check) {
    if (!existsSync(scorecardPath)) {
      console.error(`FAIL: missing ${relative(repoRoot, scorecardPath).split('\\').join('/')}; run with --write`);
      checkMismatch = true;
    } else {
      const existing = readFileSync(scorecardPath, 'utf8').replace(/\r\n?/g, '\n');
      if (existing !== rendered) {
        console.error(
          `FAIL: ${relative(repoRoot, scorecardPath).split('\\').join('/')} is out of date; run with --write`,
        );
        checkMismatch = true;
      }
    }
  }

  const { totalSkills, passedSkills, failedSkills, frontierSkills, frontierStrictPassed, totalErrors, totalWarnings } =
    scorecard.summary;
  console.log(
    `Scorecard: ${passedSkills}/${totalSkills} skills passed (${failedSkills} failed), ` +
      `frontier ${frontierStrictPassed}/${frontierSkills} strict pass, ` +
      `${totalErrors} error(s), ${totalWarnings} warning(s)`,
  );

  if (failedSkills > 0 || totalErrors > 0 || frontierStrictPassed !== frontierSkills || checkMismatch) {
    process.exit(1);
  }
}
