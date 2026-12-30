import { cp, mkdir, rm, access } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const FILES = [
  "index.html",
  "styles.css",
  "app.js",
  "favicon.svg",
  "og.jpg",
];

async function exists(filePath) {
  try {
    await access(filePath, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

await rm(DIST, { recursive: true, force: true });
await mkdir(DIST, { recursive: true });

for (const file of FILES) {
  const source = path.join(ROOT, file);
  if (!(await exists(source))) {
    throw new Error("Missing required file: " + file);
  }
  await cp(source, path.join(DIST, file));
}

const cname = path.join(ROOT, "CNAME");
if (await exists(cname)) {
  await cp(cname, path.join(DIST, "CNAME"));
}

console.log("Built static site into dist/");
