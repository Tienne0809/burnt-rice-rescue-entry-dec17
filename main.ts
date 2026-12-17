import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = [
  "1. Don't stir; scoop only pale top rice into a warm bowl, leaving scorched crust behind.",
  "2. Lay bread slice on top, cover 5 minutes to absorb smoke and keep grains fluffy, not mushy.",
  "3. Remove bread, fork-fluff, fold in butter, lemon zest and scallion greens; serve at once.",
].join("\n");

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry length out of range: ${entry.length}`);
}

function writeEntryFile(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${entry}\n`, "utf8");
}

try {
  writeEntryFile("/output/entry.txt");
} catch {
  writeEntryFile("./output/entry.txt");
}

console.log(entry);
