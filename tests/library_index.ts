import assert from "node:assert/strict";
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

interface Line {
  id: string; name: string; topics: string[]; license: string; risk: string; source: string;
  files: boolean; path?: string; reason?: string; warnings?: string[];
}

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const ALLOWED = new Set(["MIT", "MIT-0", "Apache-2.0", "BSD-2-Clause", "BSD-3-Clause", "ISC", "CC0-1.0", "CC-BY-4.0"]);
const MAX_BYTES = 1_000_000;
const MAX_PATH = 180;

const groups: { id: string; topics: { id: string }[] }[] = JSON.parse(readFileSync(join(ROOT, "categories.json"), "utf8")).groups;
const topics = new Set(groups.flatMap((group) => group.topics.map((topic) => topic.id)));
const lines = readdirSync(join(ROOT, "index")).flatMap((name) =>
  readFileSync(join(ROOT, "index", name), "utf8").trimEnd().split("\n").map((text) => ({ group: name.replace(/\.jsonl$/, ""), line: JSON.parse(text) as Line })));
const here = lines.map(({ line }) => line).filter((line) => line.files);

function walk(folder: string): { files: string[]; others: string[] } {
  const found = { files: [] as string[], others: [] as string[] };
  for (const entry of readdirSync(join(ROOT, folder), { withFileTypes: true })) {
    const path = `${folder}/${entry.name}`;
    if (entry.isDirectory()) {
      const inner = walk(path);
      found.files.push(...inner.files);
      found.others.push(...inner.others);
    } else (entry.isFile() ? found.files : found.others).push(path);
  }
  return found;
}
const tree = walk("skills");

test("every line is complete and in the file of its group", () => {
  assert.ok(lines.length > 0);
  assert.equal(new Set(lines.map(({ line }) => line.id.toLowerCase())).size, lines.length);
  for (const { group, line } of lines) {
    assert.ok(line.topics.length > 0 && line.topics.every((topic) => topics.has(topic)), line.id);
    assert.equal(line.topics[0]!.split("/")[0], group, line.id);
    assert.match(line.source, /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/tree\/[0-9a-f]{40}(\/[\w.%~/-]+)?$/, line.id);
    assert.ok(line.name && line.license, line.id);
    assert.equal(line.files, !line.reason, line.id);
  }
});

test("no blocked skill, and every warning has a reason", () => {
  for (const { line } of lines) {
    assert.ok(line.risk === "safe" || line.risk === "warn", line.id);
    assert.equal(line.risk === "warn", Boolean(line.warnings?.length), line.id);
  }
});

test("only allowed licenses have files, and each source has a notice", () => {
  for (const line of here) {
    assert.ok(ALLOWED.has(line.license), line.id);
    const notice = readFileSync(join(ROOT, "notices", `${line.id.split("/").slice(0, 2).join("__")}.txt`), "utf8");
    assert.ok(notice.split("\n").includes(`  ${line.path}`), `${line.id} is not in its notice`);
  }
});

test("the index matches the folders", () => {
  for (const line of here) assert.equal(line.path, `skills/${line.topics[0]}/${line.id.replaceAll("/", "__")}`);
  const expected = new Set(here.map((line) => line.path!));
  const found = new Set(tree.files.filter((path) => path.split("/").length > 4).map((path) => path.split("/").slice(0, 4).join("/")));
  assert.deepEqual([...found].sort(), [...expected].sort());
  const files = new Set(tree.files);
  for (const path of expected) assert.ok(files.has(`${path}/SKILL.md`), path);
  const pages = tree.files.filter((path) => path.split("/").length <= 4);
  assert.deepEqual(pages.sort(), ["skills/README.md", ...new Set(lines.map(({ group }) => `skills/${group}/README.md`))].sort());
});

test("no path leaves the repository, is a link or is too long for Windows", () => {
  assert.deepEqual(tree.others, []);
  for (const path of tree.files) {
    assert.ok(path.length <= MAX_PATH, path);
    assert.ok(!/[<>:"|?*\\\x00-\x1f]|(^|\/)\.\.?(\/|$)|[. ](\/|$)/.test(path), path);
  }
  assert.equal(new Set(tree.files.map((path) => path.toLowerCase())).size, tree.files.length);
});

test("no large files, and no files that steer git or an agent by themselves", () => {
  const loaded = new Set(["claude.md", "agents.md", "gemini.md", ".gitignore", ".gitattributes", ".gitmodules"]);
  for (const path of [...tree.files, ...walk("index").files, ...walk("notices").files]) {
    assert.ok(lstatSync(join(ROOT, path)).size <= MAX_BYTES, path);
    assert.ok(!loaded.has(path.split("/").at(-1)!.toLowerCase()), path);
  }
});
