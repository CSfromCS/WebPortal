// After each build, writes everything on the site to /llms-full.txt:
// the short facts from /llms.txt first, then the text of each page.
// It reads the finished pages, so the file always says what the site says.
import { readFile, writeFile } from "node:fs/promises";

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", middot: "·", hellip: "…", rarr: "→" };

const decode = (text) =>
  text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(code))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&(\w+);/g, (match, name) => entities[name] ?? match);

function toText(html, site) {
  const text = html
    // Leave out code, icons and anything marked as decoration.
    .replace(/<!--.*?-->|<(script|style|svg)\b.*?<\/\1>/gs, "")
    .replace(/<span\b[^>]*aria-hidden="true"[^>]*>.*?<\/span>/gs, "")
    .replace(/\s+/g, " ")
    // Project tags sit side by side on the page, so put commas between them.
    .replace(/<div\b[^>]*data-text-list[^>]*>(.*?)<\/div>/g, (_, tags) => `\n${tags.replace(/\s*<\/span>\s*<span/g, ", <span")}\n`)
    .replace(/<img\b[^>]*alt="([^"]*)"[^>]*>/g, "\n[Image: $1]\n")
    .replace(/<a\b[^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/g, (_, href, label) => {
      const words = label.replace(/<[^>]+>/g, "").trim();
      return `[${words}](${new URL(href, site)})`;
    })
    .replace(/<h([1-6])\b[^>]*>/g, (_, level) => `\n\n${"#".repeat(level)} `)
    .replace(/<li\b[^>]*>/g, "\n- ")
    .replace(/<\/?(p|div|section|article|header|ul|ol|h[1-6]|hr|br|time)\b[^>]*>/g, "\n")
    .replace(/<[^>]+>/g, "");

  return decode(text)
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n")
    .replace(/\n(?=#)/g, "\n\n");
}

export default function siteText() {
  let site;
  return {
    name: "site-text",
    hooks: {
      "astro:config:done": ({ config }) => {
        site = config.site;
      },
      "astro:build:done": async ({ dir, logger }) => {
        const facts = await readFile(new URL("llms.txt", dir), "utf8");
        const sections = [];
        // Start at Home and follow links, so unlisted pages such as drafts stay out.
        const paths = new Set(["/"]);
        for (const path of paths) {
          const file = new URL(`.${path}/index.html`.replace("//", "/"), dir);
          const html = await readFile(file, "utf8").catch(() => "");
          const main = html.match(/<main\b[^>]*>(.*)<\/main>/s)?.[1];
          if (!main) continue; // a file, or a short link such as /resume

          sections.push(`===== ${new URL(path, site)} =====\n\n${toText(main, site)}`);
          for (const [, href] of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)"/g)) {
            paths.add(href.replace(/(.)\/$/, "$1"));
          }
        }
        if (sections.length === 0) throw new Error("Found no pages to write to llms-full.txt");

        await writeFile(new URL("llms-full.txt", dir), `${[facts.trim(), ...sections].join("\n\n")}\n`);
        logger.info(`llms-full.txt written from ${sections.length} pages`);
      },
    },
  };
}
