import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import GuideBuildStatus from "./GuideBuildStatus.js";

function renderStatus(status) {
  return renderToStaticMarkup(
    createElement(GuideBuildStatus, {
      status,
      className: "stat",
      labelClassName: "statLabel",
      valueClassName: "statValue",
    }),
  );
}

test("does not render the catalog badge for an unconfirmed build", () => {
  const markup = renderStatus("Не подтверждены");

  assert.equal(markup, "");
  assert.doesNotMatch(markup, /Сборки|Не подтверждены/);
});

test("keeps the confirmed build status in the catalog card", () => {
  assert.equal(
    renderStatus("По роли"),
    '<div class="stat"><span class="statLabel">Сборки</span><strong class="statValue">По роли</strong></div>',
  );
});

test("keeps the guide fallback status in the catalog card", () => {
  assert.match(renderStatus("См. гайд"), /Сборки.*См\. гайд/);
});
