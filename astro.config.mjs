import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import rehypeLinkMentions from "./src/lib/rehypeLinkMentions.mjs";

const DEFAULT_SITE_URL = "https://heysuri.xyz";

// https://astro.build/config
const normalizeUrl = (value) => {
  if (!value) return null;
  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }
  return `https://${value}`;
};

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const vercelUrl = process.env.VERCEL_URL;
const siteUrl =
  normalizeUrl(process.env.SITE_URL) ||
  (process.env.VERCEL_ENV === "production" &&
    normalizeUrl(productionHost || vercelUrl)) ||
  normalizeUrl(vercelUrl) ||
  DEFAULT_SITE_URL;

const shouldIndexPath = (pathname) =>
  !pathname.startsWith("/notes/") && pathname !== "/side-quests/";

const walkContentFiles = (directory) => {
  const entries = readdirSync(directory, { withFileTypes: true });

  return entries.flatMap((entry) => {
    const resolved = join(directory, entry.name);

    if (entry.isDirectory()) {
      return walkContentFiles(resolved);
    }

    if (!/\.(md|mdx)$/u.test(entry.name)) {
      return [];
    }

    return [resolved];
  });
};

const readFrontmatterDate = (source, field) => {
  const match = source.match(
    new RegExp(`^${field}:\\s*["']?([^"'\n]+)["']?$`, "m"),
  );

  if (!match?.[1]) return null;

  const parsed = new Date(match[1].trim());
  return Number.isNaN(parsed.valueOf()) ? null : parsed;
};

const buildCollectionLastModEntries = (directory, targetPrefix) => {
  return walkContentFiles(directory).flatMap((filePath) => {
    const source = readFileSync(filePath, "utf8");
    const lastmod =
      readFrontmatterDate(source, "updatedDate") ||
      readFrontmatterDate(source, "publicationDate");

    if (!lastmod) return [];

    const relativePath = relative(directory, filePath).replace(/\\/g, "/");
    const slug = relativePath
      .replace(/\/index\.(md|mdx)$/u, "")
      .replace(/\.(md|mdx)$/u, "");

    return [[`${targetPrefix}${slug}/`, lastmod]];
  });
};

const noteLastModEntries = buildCollectionLastModEntries(
  fileURLToPath(new URL("./src/content/notes", import.meta.url)),
  "/writing/",
);
const projectLastModEntries = buildCollectionLastModEntries(
  fileURLToPath(new URL("./src/content/projects", import.meta.url)),
  "/projects/",
);
const latestDatedEntry = [...noteLastModEntries, ...projectLastModEntries]
  .map(([, date]) => date)
  .sort((a, b) => b.valueOf() - a.valueOf())[0];
const lastModByPath = new Map([
  ...noteLastModEntries,
  ...projectLastModEntries,
  ...(noteLastModEntries.length > 0
    ? [[
        "/writing/",
        noteLastModEntries
          .map(([, date]) => date)
          .sort((a, b) => b.valueOf() - a.valueOf())[0],
      ]]
    : []),
  ...(projectLastModEntries.length > 0
    ? [[
        "/projects/",
        projectLastModEntries
          .map(([, date]) => date)
          .sort((a, b) => b.valueOf() - a.valueOf())[0],
      ]]
    : []),
  ...(latestDatedEntry ? [["/", latestDatedEntry]] : []),
]);

const markdownConfig = {
  shikiConfig: {
    theme: "dark-plus",
  },
  remarkPlugins: [remarkMath],
  rehypePlugins: [rehypeKatex, rehypeLinkMentions],
};

export default defineConfig({
  integrations: [
    mdx({ extendMarkdownConfig: true }),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        return shouldIndexPath(pathname);
      },
      serialize: (item) => {
        const pathname = new URL(item.url).pathname;
        const lastmod = lastModByPath.get(pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  markdown: markdownConfig,
  site: siteUrl,
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  vite: {
    plugins: [tailwindcss()],
    define: {
      "import.meta.env.BUILT_AT": JSON.stringify(new Date().toISOString()),
    },
  },
});
