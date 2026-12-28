// Checks the theme for mistakes VS Code would silently ignore.
//
//   node scripts/validate.mjs [path/to/workbench.desktop.main.js]
//
// 1. Every value is a valid #RGB / #RRGGBB / #RRGGBBAA color.
// 2. Every workbench color key is one VS Code actually registers (looked up in
//    the installed VS Code bundle; skipped if the bundle can't be found).
// 3. Syntax colors meet a readable contrast ratio against the editor background.

import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { homedir } from "node:os";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const theme = JSON.parse(
  readFileSync(join(root, "themes", "coral-ember-color-theme.json"), "utf8")
);

let failures = 0;
const fail = (msg) => {
  failures++;
  console.log("  FAIL " + msg);
};

// ---------- 1. color syntax ----------
const HEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;
const allColors = [];
for (const [k, v] of Object.entries(theme.colors)) allColors.push([`colors.${k}`, v]);
for (const [k, v] of Object.entries(theme.semanticTokenColors)) {
  const fg = typeof v === "string" ? v : v.foreground;
  if (fg) allColors.push([`semanticTokenColors.${k}`, fg]);
}
theme.tokenColors.forEach((rule, i) => {
  if (rule.settings.foreground)
    allColors.push([`tokenColors[${i}] ${rule.name}`, rule.settings.foreground]);
});
console.log(`Color syntax: ${allColors.length} values`);
for (const [where, v] of allColors) if (!HEX.test(v)) fail(`${where}: "${v}"`);

// ---------- 2. workbench keys exist in VS Code ----------
function findBundle() {
  if (process.argv[2]) return process.argv[2];
  const bases = [
    join(process.env.LOCALAPPDATA || "", "Programs", "Microsoft VS Code"),
    "/usr/share/code",
    "/Applications/Visual Studio Code.app/Contents/Resources/app",
    join(homedir(), ".vscode-server", "bin"),
  ];
  for (const base of bases) {
    if (!existsSync(base)) continue;
    const candidates = [base, ...readdirSync(base).map((d) => join(base, d))];
    for (const c of candidates) {
      for (const rel of [
        "resources/app/out/vs/workbench/workbench.desktop.main.js",
        "out/vs/workbench/workbench.desktop.main.js",
      ]) {
        const p = join(c, rel);
        if (existsSync(p)) return p;
      }
    }
  }
  return null;
}

const bundlePath = findBundle();
if (!bundlePath) {
  console.log("Workbench keys: skipped (VS Code bundle not found)");
} else {
  const bundle = readFileSync(bundlePath, "utf8");
  // Terminal ANSI ids are built at runtime ("terminal.ansi" + name), so they
  // never appear as full literals in the bundle.
  const ansi = new Set(
    ["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"].flatMap(
      (c) => [`terminal.ansi${c}`, `terminal.ansiBright${c}`]
    )
  );
  // Built-in extensions (e.g. git) register their own colors in package.json.
  const extDir = join(dirname(bundlePath), "..", "..", "..", "extensions");
  const extColors = new Set();
  if (existsSync(extDir)) {
    for (const d of readdirSync(extDir)) {
      const pj = join(extDir, d, "package.json");
      if (!existsSync(pj)) continue;
      try {
        for (const c of JSON.parse(readFileSync(pj, "utf8")).contributes?.colors ?? [])
          extColors.add(c.id);
      } catch {}
    }
  }
  const keys = Object.keys(theme.colors);
  const unknown = keys.filter(
    (k) =>
      !ansi.has(k) &&
      !extColors.has(k) &&
      !bundle.includes(`"${k}"`) &&
      !bundle.includes(`'${k}'`)
  );
  console.log(`Workbench keys: ${keys.length} checked against ${bundlePath}`);
  for (const k of unknown) fail(`unknown color key "${k}"`);
}

// ---------- 3. contrast ----------
function luminance(hex) {
  const h = hex.slice(1);
  const full = h.length === 3 ? [...h].map((c) => c + c).join("") : h.slice(0, 6);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (a, b) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

const bg = theme.colors["editor.background"];
// Comments and punctuation are intentionally quiet; everything else should be
// comfortably readable (WCAG AA for normal text is 4.5:1).
const QUIET = new Set(["#6B6560", "#857D77", "#8A827C", "#A8A09A"]);
console.log(`Syntax contrast vs ${bg}:`);
const seen = new Map();
for (const rule of theme.tokenColors) {
  const fg = rule.settings.foreground;
  if (!fg || seen.has(fg)) continue;
  seen.set(fg, rule.name);
}
for (const [fg, name] of seen) {
  const ratio = contrast(fg, bg);
  const min = QUIET.has(fg) ? 3 : 4.5;
  const tag = ratio >= min ? "ok  " : "LOW ";
  console.log(`  ${tag} ${fg}  ${ratio.toFixed(2)}:1  (${name}${QUIET.has(fg) ? ", quiet" : ""})`);
  if (ratio < min) fail(`${fg} contrast ${ratio.toFixed(2)} < ${min}`);
}

// Text drawn on coral (buttons, badges) must be readable too.
const onCoral = contrast(theme.colors["button.foreground"], theme.colors["button.background"]);
console.log(`Button text on coral: ${onCoral.toFixed(2)}:1`);
if (onCoral < 4.5) fail(`button text contrast ${onCoral.toFixed(2)} < 4.5`);

console.log(failures ? `\n${failures} problem(s) found.` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
