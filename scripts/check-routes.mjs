/**
 * Crawl the running site and verify every sitemap route plus every internal
 * link found on those pages.
 *
 * Usage: node scripts/check-routes.mjs [baseUrl]
 * Default base URL: http://localhost:3000
 */

const BASE_URL = (
  process.argv[2] ??
  process.env.BASE_URL ??
  "http://localhost:3000"
).replace(/\/$/, "");

const MAX_PAGES = 100;

function toPath(url) {
  const parsed = new URL(url, BASE_URL);
  return parsed.pathname === "/" ? "/" : parsed.pathname.replace(/\/$/, "");
}

async function fetchSitemapPaths() {
  const response = await fetch(`${BASE_URL}/sitemap.xml`);
  if (!response.ok) throw new Error(`sitemap.xml returned ${response.status}`);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) =>
    toPath(match[1]),
  );
}

function extractInternalLinks(html) {
  const links = new Set();
  for (const match of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const path = match[1];
    if (path.startsWith("/api/")) continue;
    if (path.includes(".")) continue; // static files such as /sitemap.xml
    links.add(path);
  }
  return [...links];
}

const queue = await fetchSitemapPaths();
const visited = new Map();
const problems = [];

while (queue.length && visited.size < MAX_PAGES) {
  const path = queue.shift();
  if (visited.has(path)) continue;

  const response = await fetch(`${BASE_URL}${path}`, {
    redirect: "manual",
  });
  const contentType = response.headers.get("content-type") ?? "";
  const html = contentType.includes("text/html")
    ? await response.text()
    : "";

  const record = {
    path,
    status: response.status,
    title: html.match(/<title>(.*?)<\/title>/)?.[1] ?? "",
    description:
      html.match(/<meta name="description" content="(.*?)"/)?.[1] ?? "",
    h1Count: (html.match(/<h1[\s>]/g) ?? []).length,
  };
  visited.set(path, record);

  if (record.status !== 200) {
    problems.push(`${path} returned ${record.status}`);
  }
  if (html && record.h1Count !== 1) {
    problems.push(`${path} has ${record.h1Count} h1 elements`);
  }
  if (html && !record.title) {
    problems.push(`${path} has no title`);
  }
  if (html && !record.description) {
    problems.push(`${path} has no meta description`);
  }

  for (const link of extractInternalLinks(html)) {
    if (!visited.has(link) && !queue.includes(link)) queue.push(link);
  }
}

console.log(`Checked ${visited.size} pages on ${BASE_URL}`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  for (const problem of problems) console.log(`  - ${problem}`);
  process.exitCode = 1;
} else {
  console.log("All routes and internal links resolved with valid metadata.");
}
