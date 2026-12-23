import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";
import { assembleSite, products, selectProducts } from "./build-pages.mjs";

test("selects only guides affected by the changed files", () => {
  assert.deepEqual(
    selectProducts(["video-player/docs/introduction.md", "video-player/package-lock.json"])
      .map(({ slug }) => slug),
    ["video-player"]
  );
  assert.deepEqual(selectProducts(["README.md"]), []);
  assert.equal(selectProducts(["scripts/build-pages.mjs"]).length, products.length);
});

test("discovers a new guide and selects only that guide for PR CI", (t) => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "magento-doc-plan-"));
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));

  const git = (...args) => execFileSync("git", args, { cwd: temp, encoding: "utf8" });
  git("init", "--quiet");
  git("-c", "user.name=Test", "-c", "user.email=test@example.com", "commit", "--quiet", "--allow-empty", "-m", "Base");
  const base = git("rev-parse", "HEAD").trim();

  const script = path.join(fs.realpathSync(temp), "scripts", "build-pages.mjs");
  fs.mkdirSync(path.dirname(script));
  fs.copyFileSync(new URL("./build-pages.mjs", import.meta.url), script);
  const plan = (...args) => JSON.parse(execFileSync(process.execPath, [script, "plan", ...args]));
  const originalPlan = plan();
  fs.mkdirSync(path.join(temp, "new-blog"));
  fs.mkdirSync(path.join(temp, "unlisted-blog"));
  fs.writeFileSync(path.join(temp, "new-blog", "guide.json"), JSON.stringify({
    title: "New Blog",
    description: "New blog instructions.",
  }));
  fs.writeFileSync(path.join(temp, "unlisted-blog", "README.md"), "Unlisted");
  git("add", "new-blog", "unlisted-blog");
  git("-c", "user.name=Test", "-c", "user.email=test@example.com", "commit", "--quiet", "-m", "Add blogs");

  const newGuide = { slug: "new-blog", dir: "new-blog" };
  assert.deepEqual(plan(base), [newGuide]);
  assert.deepEqual(plan(), [...originalPlan, newGuide]);
});

test("assembles all guides and rejects a missing entry before replacing the site", (t) => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "magento-doc-build-"));
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));

  const sourceFor = ({ slug }) => path.join(temp, "guides", slug);
  const destination = path.join(temp, "dist");
  for (const product of products) {
    const source = sourceFor(product);
    fs.mkdirSync(source, { recursive: true });
    fs.writeFileSync(path.join(source, "index.html"), '<img src="/images/demo.png">');
  }

  assembleSite(sourceFor, destination);
  for (const { slug } of products) {
    assert.equal(
      fs.readFileSync(path.join(destination, slug, "index.html"), "utf8"),
      `<img src="/${slug}/images/demo.png">`
    );
  }
  assert.match(fs.readFileSync(path.join(destination, "index.html"), "utf8"), /href="\/video-player\//);
  assert.match(fs.readFileSync(path.join(destination, "_headers"), "utf8"), /\/video-player\/assets\/\*/);

  fs.rmSync(path.join(sourceFor({ slug: "video-player" }), "index.html"));
  assert.throws(() => assembleSite(sourceFor, destination), /Missing guide entry page.*video-player/);
  assert.ok(fs.existsSync(path.join(destination, "video-player", "index.html")));
});
