// MyBot: an agent's Markdown as Zalo text. Zalo shows plain text, so the marks go and the structure
// stays: headings and bold become plain lines, links show their address, bullets become "•".

import { chunkMarkdown, FENCE } from "../messaging-chunks";

/** Zalo cuts longer messages; an answer is sent in more than one message. */
export const ZALO_TEXT_LIMIT = 2_000;

export function zaloChunks(markdown: string): string[] {
  return chunkMarkdown(markdown, ZALO_TEXT_LIMIT).map(zaloText);
}

export function zaloText(markdown: string): string {
  const out: string[] = [];
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (line.trimStart().startsWith(FENCE)) {
      inFence = !inFence;
      continue;
    }
    out.push(inFence ? line : inlineLine(line));
  }
  return out
    .join("\n")
    .replace(/\n{3,}/gu, "\n\n")
    .trim();
}

function inlineLine(line: string): string {
  const heading = /^\s{0,3}#{1,6}\s+(.*)$/u.exec(line);
  const body = heading ? (heading[1] ?? "") : line;
  if (/^\s{0,3}([-*_])(\s*\1){2,}\s*$/u.test(body)) return "──────";
  const parts = body.split(/(`[^`]+`)/u);
  const converted = parts
    .map((part) =>
      part.startsWith("`") && part.endsWith("`") && part.length > 1 ? part.slice(1, -1) : inlineText(part),
    )
    .join("");
  return converted.replace(/^(\s*)[-*+]\s+/u, "$1• ").replace(/^\s{0,3}>\s?/u, "│ ");
}

function inlineText(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/gu, (_, alt: string, url: string) => (alt ? `${alt} (${url})` : url))
    .replace(/\[([^\]]+)\]\(([^)\s]+)[^)]*\)/gu, (_, label: string, url: string) =>
      label === url ? url : `${label} (${url})`,
    )
    .replace(/\*\*([^*]+)\*\*/gu, "$1")
    .replace(/__([^_]+)__/gu, "$1")
    .replace(/(?<![\w*])\*([^*\n]+)\*(?![\w*])/gu, "$1")
    .replace(/(?<![\w_])_([^_\n]+)_(?![\w_])/gu, "$1")
    .replace(/~~([^~]+)~~/gu, "$1");
}
