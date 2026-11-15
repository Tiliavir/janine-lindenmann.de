/*
 * Validates the built HTML, CSS and SVG in public/ with the Nu Html Checker (vnu).
 *
 * The skipped rules live in `filters` below, one per line, so a change to them
 * does not touch the build scripts in package.json (fewer merge conflicts).
 * Each filter is a regex on the vnu message; drop it once the feature is stable.
 */

import vnuJar from "vnu-jar";

const filters = [
    ".*view-transition.*", // view transitions: not yet known to vnu
    ".*CSS: Parse Error.*",
    ".*animation-timeline.*", // scroll-driven animations: not yet known to vnu
    ".*animation-range.*", // scroll-driven animations: not yet known to vnu
    ".*view-timeline.*", // scroll-driven animations: not yet known to vnu
];

try {
    const output = await vnuJar.vnu.check([
        "--skip-non-html",
        "--also-check-css",
        "--also-check-svg",
        "--filterpattern",
        filters.join("|"),
        "public",
    ]);
    if (output) console.log(output);
} catch (error) {
    console.error(error.message);
    process.exit(1);
}

console.warn(
    `\u001b[33m[WARN] Validation skips ${filters.length} rule(s) - check in vnu-check.mjs if still required.\u001b[0m`,
);
