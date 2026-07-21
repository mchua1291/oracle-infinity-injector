import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repositoryRoot = fileURLToPath(new URL("..", import.meta.url));
const read = (relativePath) =>
  readFileSync(join(repositoryRoot, relativePath), "utf8");

test("repository identity matches the intended GitHub publication", () => {
  const packageMetadata = JSON.parse(read("package.json"));
  assert.equal(packageMetadata.name, "oracle-infinity-injector");
  assert.equal(packageMetadata.private, true);
  assert.match(
    read("README.md"),
    /github\.com\/mchua1291\/oracle-infinity-injector\.git/,
  );
});

test("public repository governance files mirror the Inspector conventions", () => {
  for (const path of [
    ".github/ISSUE_TEMPLATE/bug_report.yml",
    ".github/dependabot.yml",
    ".github/pull_request_template.md",
    ".github/workflows/ci.yml",
    ".github/workflows/release-package.yml",
    "CHANGELOG.md",
    "CONTRIBUTING.md",
    "SECURITY.md",
  ]) {
    assert.ok(existsSync(join(repositoryRoot, path)), path);
  }

  const ci = read(".github/workflows/ci.yml");
  assert.match(ci, /branches: \[main\]/);
  assert.match(ci, /pull_request:/);
  assert.match(ci, /workflow_dispatch:/);
  assert.match(ci, /permissions:\s+contents: read/);

  const release = read(".github/workflows/release-package.yml");
  assert.match(release, /release:\s+types: \[published\]/);
  assert.match(release, /permissions:\s+contents: write/);
  assert.match(release, /oracle-infinity-injector-/);
});

test("the publication retains the reference repository's no-license policy", () => {
  const licenseFiles = readdirSync(repositoryRoot).filter((name) =>
    /^licen[cs]e(?:\.|$)/i.test(name),
  );
  assert.deepEqual(licenseFiles, []);
  assert.match(read("README.md"), /No open-source license is currently granted/);
});
