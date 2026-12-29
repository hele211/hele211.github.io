import React from "react";
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import App from "../client/src/App";
import { projects } from "../client/src/data/projects";
import { posts } from "../client/src/data/posts";

const output = path.resolve("dist/public");
const template = await readFile(path.join(output, "index.html"), "utf8");
const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
const pages = [
  {
    route: "/",
    title: "Le He — Scientist & Builder",
    description:
      "Le He, PhD — neuroimmunologist at the Francis Crick Institute, London. CNS autoimmunity research, lab instruments, and AI-connected tools for the bench.",
  },
  {
    route: "/building",
    title: "Building — Le He",
    description:
      "Instruments and software Le He builds for the lab: LNP instrumentation, cRICKnote, and autoScale.",
  },
  ...projects.map(project => ({
    route: `/building/${project.slug}`,
    title: `${project.title} — Le He | Scientist & Builder`,
    description: project.intro,
  })),
  {
    route: "/blog",
    title: "Blog — Le He",
    description:
      "Notes on neuroimmunology, tools for the lab, and AI in science.",
  },
  ...posts.map(post => ({
    route: `/blog/${post.slug}`,
    title: `${post.title} — Le He`,
    description: post.summary || "Le He's blog.",
  })),
  {
    route: "/404",
    title: "Page not found — Le He",
    description:
      "This page could not be found. Explore Le He's research and scientific tools.",
  },
];
for (const page of pages) {
  const markup = renderToString(
    <Router ssrPath={page.route}>
      <App />
    </Router>
  );
  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${escape(page.title)}</title>`)
    .replace(
      /(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/,
      `$1${escape(page.description)}$2`
    )
    .replace(
      /(<meta\s+property="og:title"\s+content=")[^"]*("\s*\/?>)/,
      `$1${escape(page.title)}$2`
    )
    .replace(
      /(<meta\s+property="og:description"\s+content=")[^"]*("\s*\/?>)/,
      `$1${escape(page.description)}$2`
    )
    .replace(
      /(<meta\s+name="twitter:title"\s+content=")[^"]*("\s*\/?>)/,
      `$1${escape(page.title)}$2`
    )
    .replace(
      /(<meta\s+name="twitter:description"\s+content=")[^"]*("\s*\/?>)/,
      `$1${escape(page.description)}$2`
    )
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
  if (page.route === "/404")
    html = html.replace(
      "</head>",
      '<meta name="robots" content="noindex" /></head>'
    );
  const directory =
    page.route === "/" ? output : path.join(output, page.route.slice(1));
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, "index.html"), html);
  if (page.route === "/404")
    await writeFile(path.join(output, "404.html"), html);
  console.log(`Static page: ${page.route}`);
}
