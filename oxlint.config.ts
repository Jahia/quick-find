import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const url = "https://raw.githubusercontent.com/Jahia/jahia-dev/v1.0.0/oxlintrc.json";
const dir = join(tmpdir(), "jahia-dev");
const cache = join(dir, `${createHash("sha256").update(url).digest("hex")}.json`);

async function load() {
  try {
    return JSON.parse(await readFile(cache, "utf8"));
  } catch {}
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const text = await response.text();
  await mkdir(dir, { recursive: true });
  await writeFile(cache, text);
  return JSON.parse(text);
}

export default {
  extends: [await load()],
  ignorePatterns: ["tests/**", "src/main/resources/javascript/**"],
  rules: {
    // A rule of the former ESLint configuration.
    "typescript/no-shadow": "error",
    // oxlint has no port of react/boolean-prop-naming, so the is*/has* naming of a boolean prop is
    // a review rule.
    // Off: each one fails on code that predates oxlint.
    "jsx-a11y/no-noninteractive-element-interactions": "off",
    "jsx-a11y/prefer-tag-over-role": "off",
    "jsx-a11y/role-supports-aria-props": "off",
    "react/refs": "off",
    "react/set-state-in-effect": "off",
  },
};
