// Notice: tested with version `UNRELEASED`
// https://github.com/nickgerace/topical-changes

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";

const config = fileURLToPath(new URL("./commitlint.config.mjs", import.meta.url));
const header = "api: add health check";
const description = "Explain why the health check is needed.";
const message = `${header}\n\n${description}`;
const unicodeHeader = `api: add ${"x".repeat(40)}🦀`;

const cases = [
  ["a Topical Changes message", message],
  ["CRLF line endings", message.replaceAll("\n", "\r\n")],
  ["a description beginning with BREAKING CHANGE", `${header}\n\nBREAKING CHANGE: Remove the old check.`],
  [
    "a 50-character header and a 72-character description line",
    `${unicodeHeader}\n\n${"🦀".repeat(72)}`,
  ],
  ["another trailer", `${message}\n\nRefs: #12`],
  ["a header that names the trailer", `co-authored-by: document the trailer\n\n${description}`],
  [
    "a trailer example inside prose",
    `${message}\nCo-authored-by: Example <a@example.org>\nSee the example above.`,
  ],
  ["an empty subject", `: add health check\n\n${description}`, /header must have the format/],
  ["a missing colon", `api add health check\n\n${description}`, /header must have the format/],
  ["no space after the colon", `api:add health check\n\n${description}`, /header must have the format/],
  ["whitespace in the subject", `a pi: add health check\n\n${description}`, /header must have the format/],
  ["a leading blank line", `\n${message}`, /header must have the format/],
  ["a whitespace-only title", `api:  \t\n\n${description}`, /header must have the format/],
  ...["fix", "feat", "chore"].map((label) => [
    `the action label ${label}`,
    `${label}: add health check\n\n${description}`,
    /subject must name a domain/,
  ]),
  ["a 51-character header", `${unicodeHeader}x\n\n${description}`, /header must be 50 characters/],
  ["a missing separator", `${header}\n${description}`, /a blank line must separate/],
  ["a whitespace-only separator", `${header}\n \t\n${description}`, /a blank line must separate/],
  ["a missing description", `${header}\n\n`, /description must be non-empty/],
  ["a whitespace-only description", `${header}\n\n \t`, /description must be non-empty/],
  [
    "a 73-character URL",
    `${message}\nhttps://example.org/${"x".repeat(53)}`,
    /line 4 must be 72 characters/,
  ],
  ["a long footer line", `${message}\n\nRefs: ${"x".repeat(67)}`, /line 5 must be 72 characters/],
  [
    "a standalone co-author trailer",
    `${message}\n\nCo-authored-by: Example <a@example.org>`,
    /must not contain co-author trailers/,
  ],
  [
    "a mixed-case co-author trailer",
    `${message}\n\nCo-Authored-By: Example <a@example.org>`,
    /must not contain co-author trailers/,
  ],
  [
    "a co-author trailer with a continuation line",
    `${message}\n\nCo-authored-by: Example\n <a@example.org>`,
    /must not contain co-author trailers/,
  ],
  [
    "a co-author trailer followed by a newline",
    `${message}\n\nCo-authored-by: Example <a@example.org>\n`,
    /must not contain co-author trailers/,
  ],
  [
    "a co-author alongside a breaking change footer",
    `${message}\n\nBREAKING CHANGE: Remove the old check.\nCo-authored-by: A <a@example.org>`,
    /must not contain co-author trailers/,
  ],
  ["a normally ignored fixup message", `fixup! ${header}`, /header must have the format/],
];

for (const [name, input, error] of cases) {
  test(name, () => {
    const result = spawnSync("commitlint", ["--config", config, "--color", "false"], {
      input,
      encoding: "utf8",
    });
    assert.ifError(result.error);
    const output = result.stdout + result.stderr;
    if (error) {
      assert.notEqual(result.status, 0, output);
      assert.match(output, error);
    } else {
      assert.equal(result.status, 0, output);
    }
  });
}
