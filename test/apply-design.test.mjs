// The record's problems: a spacing step named like a display value is one.
import { test } from "node:test";
import assert from "node:assert/strict";
import { problems } from "../scripts/apply-design.mjs";

test("a spacing step named block would give inline-block a width", () => {
  const rec = { tokens: { colors: {}, typography: { display: { fontFamily: "A" }, copy: { fontFamily: "B" } }, spacing: { block: "2rem" } } };
  assert.match(problems(rec).join(" "), /tokens\.spacing\.block: a display name/);
});

test("headings' case is none or uppercase, and reaches the theme as --case-heading", async () => {
  const { themeCss } = await import("../scripts/apply-design.mjs");
  const rec = (heading) => ({ tokens: { colors: {}, typography: { display: { fontFamily: "A", fontSize: "2rem" }, copy: { fontFamily: "B", fontSize: "1rem" } }, case: { heading } } });
  assert.match(problems(rec("capitalize")).join(" "), /tokens\.case\.heading is "capitalize"; it is none \(as written\) or uppercase/);
  // a record from before the token says so, not sentence case by silence
  assert.match(problems({ tokens: { ...rec("none").tokens, case: undefined } }).join(" "), /tokens\.case\.heading is null; it is none \(as written\) or uppercase/);
  assert.match(problems({ tokens: { ...rec("none").tokens, case: { heading: "none", button: "uppercase" } } }).join(" "), /tokens\.case\.button: the only case token is heading/);
  assert.doesNotMatch(problems(rec("uppercase")).join(" "), /tokens\.case/);
  assert.match(themeCss(rec("uppercase")), /--case-heading: uppercase;/);
});
