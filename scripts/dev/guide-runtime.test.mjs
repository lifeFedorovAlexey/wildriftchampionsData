import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

test("the worker can load the guide parser with only root runtime dependencies", () => {
  const root = createRequire(new URL("../../package.json", import.meta.url));
  const { JSDOM } = root("jsdom");
  const dom = new JSDOM("<title>guide</title>");
  assert.equal(dom.window.document.title, "guide");
  dom.window.close();
  const parser = root("./ui/scripts/parse-wildriftfire-guide.cjs");
  assert.equal(typeof parser.runGuideScrapePipeline, "function");
});
