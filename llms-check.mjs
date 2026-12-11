/*
 * Guards the hand-written public/llms.txt against drift from the built site:
 * every link to this site must point to a built page; telephone, e-mail and
 * every named area served must match the schema.org JSON-LD of the start page.
 */

import fs from "node:fs/promises";

const rootDir = (process.argv[2] || "public").replace(/\/$/, "");

const llms = await fs.readFile(`${rootDir}/llms.txt`, "utf-8");
const index = await fs.readFile(`${rootDir}/index.html`, "utf-8");

const jsonLd =
    /<script type="?application\/ld\+json"?>([\s\S]*?)<\/script>/i.exec(
        index,
    )?.[1];
if (!jsonLd) {
    console.error(
        `❌ llms.txt check: no JSON-LD found in ${rootDir}/index.html`,
    );
    process.exit(1);
}
const business = JSON.parse(jsonLd);
const origin = new URL(business.url).origin;

const problems = [];

const escapedOrigin = origin.replaceAll(".", String.raw`\.`);
const linkRe = new RegExp(String.raw`${escapedOrigin}(/[^\s),]*)?`, "g");
const paths = new Set([...llms.matchAll(linkRe)].map(([, path = "/"]) => path));
const pageFile = (path) => (path.endsWith("/") ? `${path}index.html` : path);
const missing = await Promise.all(
    [...paths].map((path) =>
        fs.access(`${rootDir}${pageFile(path)}`).then(
            () => null,
            () => path,
        ),
    ),
);
for (const path of missing.filter(Boolean)) {
    problems.push(`link ${origin}${path} has no page in ${rootDir}/`);
}

const digits = (text) => text.replaceAll(/\D/g, "");
const phones = [...llms.matchAll(/\+\d[\d ]{6,}\d/g)].map(([p]) => digits(p));
if (!phones.includes(digits(business.telephone))) {
    problems.push(`telephone ${business.telephone} from JSON-LD is missing`);
}
if (!llms.includes(business.email)) {
    problems.push(`e-mail ${business.email} from JSON-LD is missing`);
}

for (const { name } of business.areaServed ?? []) {
    if (name && !llms.includes(name)) {
        problems.push(`area served "${name}" from JSON-LD is missing`);
    }
}

if (problems.length) {
    console.error(`❌ llms.txt check failed:\n  ${problems.join("\n  ")}`);
    process.exit(1);
}
console.log(
    `🤖 llms.txt: ${paths.size} link(s), telephone, e-mail and areas served match`,
);
