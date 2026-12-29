import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("root app shell exposes the CineGlam Media hero", async () => {
  const page = await readFile(new URL("../components/hero-showreel.tsx", import.meta.url), "utf8");

  assert.match(page, /Your Complete 360° Brand &amp; Marketing Partner/i);
  assert.match(page, /We build brands\. We create experiences\. We drive growth\./i);
  assert.match(page, /Let&apos;s Build Your Brand/i);
});
