import assert from "node:assert/strict";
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
