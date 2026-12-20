// Static export writes /crimson-night/wiki as wiki.html next to the wiki/ folder of its
// sub-pages. Also write wiki/index.html so hosts that prefer the folder still find it.
import { copyFileSync, existsSync } from "node:fs"

const pairs = [["out/crimson-night/wiki.html", "out/crimson-night/wiki/index.html"]]
for (const [from, to] of pairs) if (existsSync(from)) copyFileSync(from, to)
