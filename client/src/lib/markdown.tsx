import type { ReactNode } from "react";

/**
 * Small, dependency-free Markdown renderer that produces React elements
 * (never raw HTML), so it is safe to use with posts written by the site owner
 * and renders identically on the server and in the browser.
 *
 * Supported: #/##/### headings, paragraphs, **bold**, *italic*, `code`,
 * [links](url), images, - lists, 1. lists, > quotes, ``` code blocks, --- rules.
 */

const INLINE_PATTERN =
  /(\*\*[^*\n]+\*\*|`[^`\n]+`|!\[[^\]\n]*\]\([^)\s]+\)|\[[^\]\n]+\]\([^)\s]+\)|(?<![\w*])\*[^*\s](?:[^*\n]*[^*\s])?\*(?![\w*])|(?<![\w_])_[^_\s](?:[^_\n]*[^_\s])?_(?![\w_]))/;

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let rest = text;
  let index = 0;
  while (rest) {
    const match = rest.match(INLINE_PATTERN);
    if (!match || match.index === undefined) {
      nodes.push(rest);
      break;
    }
    if (match.index > 0) nodes.push(rest.slice(0, match.index));
    const token = match[0];
    const key = `${keyPrefix}-${index++}`;
    if (token.startsWith("**")) {
      nodes.push(<strong key={key}>{renderInline(token.slice(2, -2), key)}</strong>);
    } else if (token.startsWith("`")) {
      nodes.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("![")) {
      const image = token.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
      if (image)
        nodes.push(
          <img key={key} src={image[2]} alt={image[1]} loading="lazy" />
        );
    } else if (token.startsWith("[")) {
      const link = token.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (link) {
        const external = /^https?:\/\//.test(link[2]);
        nodes.push(
          <a
            key={key}
            href={link[2]}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {renderInline(link[1], key)}
          </a>
        );
      }
    } else {
      nodes.push(<em key={key}>{renderInline(token.slice(1, -1), key)}</em>);
    }
    rest = rest.slice(match.index + token.length);
  }
  return nodes;
}

const isBlockStart = (line: string) =>
  /^(#{1,3} |```|> |- |\* |\d+\. |---+\s*$|!\[[^\]]*\]\([^)\s]+\)\s*$)/.test(
    line
  );

export function Markdown({
  source,
  className = "post-body",
}: {
  source: string;
  className?: string;
}) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let blockKey = 0;
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    const key = `block-${blockKey++}`;

    if (/^```/.test(line)) {
      const language = line.slice(3).trim();
      const code: string[] = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) {
        code.push(lines[i]);
        i++;
      }
      i++;
      blocks.push(
        <pre key={key}>
          <code data-language={language || undefined}>{code.join("\n")}</code>
        </pre>
      );
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const children = renderInline(heading[2], key);
      // The post title is the page's h1, so Markdown headings start at h2.
      if (level === 1) blocks.push(<h2 key={key}>{children}</h2>);
      else if (level === 2) blocks.push(<h3 key={key}>{children}</h3>);
      else blocks.push(<h4 key={key}>{children}</h4>);
      i++;
      continue;
    }

    if (/^---+\s*$/.test(line)) {
      blocks.push(<hr key={key} />);
      i++;
      continue;
    }

    if (/^>/.test(line)) {
      const quote: string[] = [];
      while (i < lines.length && /^>/.test(lines[i])) {
        quote.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        <blockquote key={key}>
          {quote.map((text, qi) => (
            <p key={qi}>{renderInline(text, `${key}-${qi}`)}</p>
          ))}
        </blockquote>
      );
      continue;
    }

    if (/^(-|\*)\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^(-|\*)\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^(-|\*)\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={key}>
          {items.map((text, ii) => (
            <li key={ii}>{renderInline(text, `${key}-${ii}`)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol key={key}>
          {items.map((text, ii) => (
            <li key={ii}>{renderInline(text, `${key}-${ii}`)}</li>
          ))}
        </ol>
      );
      continue;
    }

    const image = line.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (image) {
      blocks.push(
        <figure key={key}>
          <img src={image[2]} alt={image[1]} loading="lazy" />
        </figure>
      );
      i++;
      continue;
    }

    // Paragraph: consecutive lines until a blank line or another block.
    const paragraph: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      (paragraph.length === 0 || !isBlockStart(lines[i]))
    ) {
      paragraph.push(lines[i]);
      i++;
    }
    const children: ReactNode[] = [];
    paragraph.forEach((raw, pi) => {
      const lineBreak = / {2,}$/.test(raw) || raw.endsWith("\\");
      const text = raw.trim().replace(/\\$/, "").trim();
      if (pi) children.push(" ");
      children.push(...renderInline(text, `${key}-${pi}`));
      if (lineBreak && pi < paragraph.length - 1)
        children.push(<br key={`${key}-br-${pi}`} />);
    });
    blocks.push(<p key={key}>{children}</p>);
  }

  return <div className={className}>{blocks}</div>;
}
