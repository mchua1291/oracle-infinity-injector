import assert from "node:assert/strict";
import {
  existsSync,
  readFileSync,
  readdirSync,
  statSync,
} from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repositoryRoot = fileURLToPath(new URL("..", import.meta.url));
const read = (relativePath, encoding = "utf8") =>
  readFileSync(join(repositoryRoot, relativePath), encoding);

const markdownFiles = readdirSync(repositoryRoot, { recursive: true })
  .filter((path) => {
    const normalized = path.replaceAll("\\", "/");
    return (
      extname(path) === ".md" &&
      !normalized.startsWith(".git/") &&
      !normalized.startsWith("node_modules/")
    );
  })
  .sort();

test("local Markdown links and image references resolve", () => {
  const markdownLink = /!?\[[^\]]*\]\(([^)]+)\)/g;

  for (const markdownPath of markdownFiles) {
    const source = read(markdownPath);
    for (const match of source.matchAll(markdownLink)) {
      const rawTarget = match[1].trim().replace(/^<|>$/g, "");
      const target = rawTarget.split(/\s+["']/)[0].split("#")[0];
      if (!target || /^(?:https?:|mailto:)/i.test(target)) continue;

      const absoluteTarget = resolve(
        repositoryRoot,
        dirname(markdownPath),
        decodeURIComponent(target),
      );
      assert.ok(
        existsSync(absoluteTarget),
        `${markdownPath} references missing local target: ${target}`,
      );
    }
  }
});

test("the user documentation covers every synthetic template", () => {
  const documented = `${read("README.md")}\n${read("docs/USER_GUIDE.md")}`;
  for (const template of [
    "Page View",
    "View Product",
    "View Category",
    "Add Product to Cart",
    "Remove Product from Cart",
    "View Shopping Cart Items",
    "Checkout",
    "Purchase Product",
  ]) {
    assert.match(documented, new RegExp(template), template);
  }
});

test("documentation screenshots are present and encoded as JPEG", () => {
  for (const imagePath of [
    "docs/images/01-injector-overview.jpg",
    "docs/images/02-synthetic-events.jpg",
    "docs/images/03-existing-tag-warning.jpg",
    "docs/images/04-payload-authorization.jpg",
  ]) {
    const bytes = read(imagePath, null);
    assert.ok(statSync(join(repositoryRoot, imagePath)).size > 40_000, imagePath);
    assert.deepEqual([...bytes.subarray(0, 3)], [0xff, 0xd8, 0xff], imagePath);
  }
});
