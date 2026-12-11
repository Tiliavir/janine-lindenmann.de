/*
 * Validates the built HTML, CSS and SVG with the Nu Html Checker (vnu).
 *
 * The skipped rules live in `filters` below, one per line, so a change to them
 * does not touch the build scripts in package.json (fewer merge conflicts).
 * Each filter is a regex on the vnu message; drop it once the feature is stable.
 */

import { spawnSync } from "node:child_process";

const rootDir = (process.argv[2] || "public").replace(/\/$/, "");

const filters = [
    ".*view-transition.*", // view transitions: not yet known to vnu
    ".*CSS: Parse Error.*",
];

const result = spawnSync(
    "npx",
    [
        "vnu",
        "--skip-non-html",
        "--also-check-css",
        "--also-check-svg",
        "--filterpattern",
        filters.join("|"),
        rootDir,
    ],
    { stdio: "inherit" },
);

if (result.error) {
    console.error(`❌ vnu: ${result.error.message}`);
    process.exit(1);
}
if (result.status !== 0) {
    process.exit(result.status ?? 1);
}

console.warn(
    `\u001b[33m[WARN] Validation skips ${filters.length} rule(s) - check in vnu-check.mjs if still required.\u001b[0m`,
);
