import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { extname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repositoryRoot = fileURLToPath(new URL("..", import.meta.url));

const read = (relativePath) =>
  readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");

const publishableTextFiles = readdirSync(repositoryRoot, { recursive: true })
  .filter((path) => {
    const normalized = path.replaceAll("\\", "/");
    return (
      !normalized.startsWith(".git/") &&
      !normalized.startsWith("node_modules/") &&
      (new Set([".css", ".html", ".js", ".json", ".md", ".mjs", ".yaml", ".yml"]).has(
        extname(path),
      ) || new Set([".gitattributes", ".gitignore"]).has(normalized))
    );
  })
  .sort();

const readPublishable = (relativePath) =>
  readFileSync(join(repositoryRoot, relativePath), "utf8");

test("the publishable tree contains only documented synthetic CX Tag URLs", () => {
  const allowedExamples = new Set([
    "{accountGuid}/{tagId}",
    "example-account-guid/example-tag-id",
    "example-account-guid/other-example-tag-id",
  ]);
  const tagUrl =
    /https:\/\/d\.oracleinfinity\.io\/infy\/acs\/account\/([^/\s"'<>]+)\/js\/([^/\s"'<>]+)\/odc\.js/g;

  for (const path of publishableTextFiles) {
    for (const match of readPublishable(path).matchAll(tagUrl)) {
      assert.ok(
        allowedExamples.has(`${match[1]}/${match[2]}`),
        `${path} contains a non-synthetic Oracle Infinity tag destination`,
      );
    }
  }
});

test("public-facing metadata identifies the project as unofficial", () => {
  const manifest = JSON.parse(read("manifest.json"));
  const packageMetadata = JSON.parse(read("package.json"));
  assert.equal(packageMetadata.name, "oracle-infinity-injector");
  assert.match(manifest.description, /Unofficial/);
  assert.doesNotMatch(manifest.description, /Internal Sales Engineering/);
});

test("customer and machine-local identifiers are not published", () => {
  const forbidden = [
    new RegExp(String.fromCharCode(76, 101, 120, 105, 115, 78, 101, 120, 105, 115), "i"),
    /@oracle\.(?:com|net)/i,
    /[a-z]:[\\/]users[\\/]/i,
  ];

  for (const path of publishableTextFiles) {
    for (const pattern of forbidden) {
      assert.doesNotMatch(readPublishable(path), pattern, path);
    }
  }
});
