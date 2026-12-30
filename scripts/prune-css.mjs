import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);

function load(name) {
  try {
    return require(name);
  } catch {
    const astro = require.resolve('tailwindcss/package.json');
    return createRequire(astro)(name);
  }
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

// Pages in the same section share one pruned stylesheet set, so the browser reuses it.
function section(rel) {
  const p = rel.split(path.sep).join('/');
  if (p === 'index.html') return 'home';
  if (p.startsWith('services/animated-ads/')) return 'animated-ads';
  if (p === 'services/index.html') return 'services';
  if (p.startsWith('services/') || p.startsWith('work/') || p.startsWith('demos/')) return 'product';
  if (p.startsWith('blog/')) return 'blog';
  if (p.startsWith('resources/')) return 'resources';
  return 'general';
}

/** Builds external stylesheets without selectors whose classes never occur in the built pages. */
export default function pruneCss() {
  return {
    name: 'smesh-prune-css',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const postcss = load('postcss');
        let parser = load('postcss-selector-parser');
        parser = parser.default || parser;
        const root = fileURLToPath(dir);
        const pages = [];
        const jsCache = new Map();

        const readJs = (url, seen) => {
          if (seen.has(url)) return '';
          seen.add(url);
          const file = path.join(root, url);
          if (!fs.existsSync(file)) return '';
          if (!jsCache.has(url)) jsCache.set(url, fs.readFileSync(file, 'utf8'));
          const js = jsCache.get(url);
          let result = js;
          for (const m of js.matchAll(/(?:from\s*|import\s*\(?\s*)["']([^"']+\.js)["']/g)) {
            const dep = m[1];
            let next;
            if (dep.startsWith('/')) next = dep;
            else if (dep.startsWith('.')) next = path.posix.join(path.posix.dirname(url), dep);
            else continue;
            result += '\n' + readJs(next, seen);
          }
          return result;
        };

        for (const file of walk(root)) {
          const html = fs.readFileSync(file, 'utf8');
          const links = [...html.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*>/g)]
            .map((m) => m[0].match(/\bhref="(\/_astro\/[^"]+\.css)"/)?.[1])
            .filter(Boolean);
          if (!links.length) continue;
          const tokens = new Set(html.match(/[\w-]+/g) || []);
          const seen = new Set();
          for (const m of html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)="(\/_astro\/[^"]+\.js)"[^>]*>/g)) {
            for (const t of readJs(m[1], seen).match(/[\w-]+/g) || []) tokens.add(t);
          }
          const rel = path.relative(root, file);
          pages.push({ file, html, links, tokens, key: section(rel) + '|' + links.join('|') });
        }

        const groups = new Map();
        for (const page of pages) {
          if (!groups.has(page.key)) groups.set(page.key, []);
          groups.get(page.key).push(page);
        }

        const parsedCache = new Map();
        function required(selector) {
          if (!parsedCache.has(selector)) {
            let result;
            try {
              const ast = parser().astSync(selector);
              // Return a function so alternatives in :is() and :where() are handled correctly.
              const compile = (node) => {
                if (node.type === 'class') return (t) => t.has(node.value);
                if (node.type === 'pseudo') {
                  const name = node.value.toLowerCase();
                  if ([':is', ':where', ':matches', ':-webkit-any'].includes(name)) {
                    const branches = node.nodes.map(compile);
                    return (t) => branches.some((b) => b(t));
                  }
                  if (name === ':has') {
                    const branches = node.nodes.map(compile);
                    return (t) => branches.some((b) => b(t));
                  }
                  // :not() and other pseudos never make a selector impossible on their own.
                  return () => true;
                }
                if (node.nodes) {
                  const children = node.nodes.map(compile);
                  return (t) => children.every((c) => c(t));
                }
                return () => true;
              };
              result = compile(ast);
            } catch {
              result = () => true;
            }
            parsedCache.set(selector, result);
          }
          return parsedCache.get(selector);
        }

        const generated = new Set();
        const original = new Set();

        for (const list of groups.values()) {
          const tokens = new Set();
          for (const p of list) for (const t of p.tokens) tokens.add(t);
          const replacement = new Map();

          const links = list[0].links;
          for (const link of links) original.add(link);

          // Merge the page's stylesheets in their original order to preserve the cascade
          // and reduce render-blocking requests to one.
          const combined = links.map((l) => fs.readFileSync(path.join(root, l), 'utf8')).join('\n');
          const css = postcss.parse(combined);
          css.walkRules((rule) => {
            let parent = rule.parent;
            while (parent) {
              if (parent.type === 'atrule' && /keyframes$/i.test(parent.name)) return;
              parent = parent.parent;
            }
            const selectors = rule.selectors || [rule.selector];
            const kept = selectors.filter((s) => required(s)(tokens));
            if (!kept.length) rule.remove();
            else if (kept.length !== selectors.length) rule.selector = kept.join(',');
          });
          let changed = true;
          while (changed) {
            changed = false;
            css.walkAtRules((at) => {
              if ((at.name === 'media' || at.name === 'supports') && at.nodes && at.nodes.length === 0) {
                at.remove();
                changed = true;
              }
            });
          }
          const output = css.toString();
          const hash = crypto.createHash('sha256').update(output).digest('hex').slice(0, 12);
          const group = list[0].key.split('|')[0];
          const url = '/_astro/site-' + group + '.' + hash + '.css';
          fs.writeFileSync(path.join(root, url), output);
          generated.add(url);

          for (const page of list) {
            let first = true;
            const html = page.html.replace(/<link\b[^>]*\brel="stylesheet"[^>]*>/g, (tag) => {
              const href = tag.match(/\bhref="(\/_astro\/[^"]+\.css)"/)?.[1];
              if (!href) return tag;
              if (!first) return '';
              first = false;
              return tag.replace(href, url);
            });
            fs.writeFileSync(page.file, html);
          }
        }

        for (const link of original) {
          if (!generated.has(link)) fs.rmSync(path.join(root, link), { force: true });
        }
        logger.info('Generated ' + generated.size + ' pruned, cacheable stylesheets.');
      },
    },
  };
}
