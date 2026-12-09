import assert from "node:assert/strict";
import test from "node:test";
import { placePatchCreatorOpinions } from "./patch-creator-opinion-placement.js";

test("attaches opinions to only the first general card and never to AAA ARAM or item rows", () => {
  const ir = { entityKind: "champion", entitySlug: "irelia", ordinal: 2 };
  const mode = { ...ir, ordinal: 1, scope: { type: "game-mode" } };
  const duplicate = { ...ir, ordinal: 3 };
  const item = { ...ir, entityKind: "item" };
  const modeOnly = { ...mode, entitySlug: "garen" };
  const placement = placePatchCreatorOpinions("7.3g", [mode, item, ir, duplicate, modeOnly]);
  assert.deepEqual([...placement.keys()], [ir]);
  assert.deepEqual(placement.get(ir).map(({ author }) => author.id), ["inq", "kp4", "kazur"]);
  assert.equal(placePatchCreatorOpinions("7.3h", [ir]).size, 0);
});
