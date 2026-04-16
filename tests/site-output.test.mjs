import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const htmlPath = new URL("../dist/index.html", import.meta.url);

test("homepage uses the simplified single-page section structure", async () => {
  const html = await readFile(htmlPath, "utf8");

  assert.match(html, /id="hero"/);
  assert.match(html, /id="about"/);
  assert.match(html, /id="projects"/);
  assert.match(html, /id="now"/);
  assert.doesNotMatch(html, /id="experience"/);
  assert.doesNotMatch(html, /id="education"/);
});

test("homepage uses the SeeJayR chinese identity and contact links", async () => {
  const html = await readFile(htmlPath, "utf8");

  assert.match(html, /<html lang="zh-CN">/);
  assert.match(html, /<title>SeeJayR - 构建者 \/ 分享者<\/title>/);
  assert.match(html, /id="contact"/);
  assert.match(html, /我在 AI 时代持续构建、学习、记录/);
  assert.match(html, /https:\/\/github\.com\/chenjiarui123/);
  assert.match(html, /mailto:1427907383@qq\.com/);
});
