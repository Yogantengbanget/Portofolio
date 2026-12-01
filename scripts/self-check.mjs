import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const filesToScan = [
  "data/profile.ts",
  "data/projects.ts",
  "app/layout.tsx",
  "app/page.tsx",
  "app/globals.css",
  "components/PortfolioClient.tsx",
  "DESIGN.md"
];

// 1. Verify zero em dashes anywhere in source and documentation
for (const relPath of filesToScan) {
  const fullPath = path.join(rootDir, relPath);
  const content = fs.readFileSync(fullPath, "utf8");
  assert.equal(
    content.includes("\u2014"),
    false,
    `Em dash found in ${relPath}`
  );
}

// 2. Verify WCAG AA contrast across Apple dark and light bands
function relativeLuminance(hex) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const lin = (c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const checks = [
  { name: "Dark band primary text on #000000", fg: "#f5f5f7", bg: "#000000", min: 4.5 },
  { name: "Dark band muted text on #000000", fg: "#a1a1a6", bg: "#000000", min: 4.5 },
  { name: "Dark band muted text on #161617", fg: "#a1a1a6", bg: "#161617", min: 4.5 },
  { name: "Dark band Apple Blue on #000000", fg: "#2997ff", bg: "#000000", min: 4.5 },
  { name: "Dark band Apple Blue on #161617", fg: "#2997ff", bg: "#161617", min: 4.5 },
  { name: "Primary Apple Blue pill white text", fg: "#ffffff", bg: "#0066cc", min: 4.5 },
  { name: "Light band primary text on #f5f5f7", fg: "#1d1d1f", bg: "#f5f5f7", min: 4.5 },
  { name: "Light band primary text on #ffffff", fg: "#1d1d1f", bg: "#ffffff", min: 4.5 },
  { name: "Light band muted text on #f5f5f7", fg: "#515154", bg: "#f5f5f7", min: 4.5 },
  { name: "Light band muted text on #ffffff", fg: "#515154", bg: "#ffffff", min: 4.5 },
  { name: "Light band Apple Blue link on #f5f5f7", fg: "#0066cc", bg: "#f5f5f7", min: 4.5 },
  { name: "Light band Apple Blue link on #ffffff", fg: "#0066cc", bg: "#ffffff", min: 4.5 },
  { name: "Light band outline button border on #ffffff", fg: "#6e6e73", bg: "#ffffff", min: 3.0 }
];

for (const check of checks) {
  const ratio = contrastRatio(check.fg, check.bg);
  assert.equal(
    ratio >= check.min,
    true,
    `Contrast failure on ${check.name}: ${ratio.toFixed(2)} < ${check.min}`
  );
}

// 3. Verify all navigation target section IDs and accessibility/token invariants
const clientCode = fs.readFileSync(
  path.join(rootDir, "components/PortfolioClient.tsx"),
  "utf8"
);
for (const sectionId of [
  'id="hero"',
  'id="about"',
  'id="work"',
  'id="credentials"',
  'id="experience"',
  'id="contact"'
]) {
  assert.equal(
    clientCode.includes(sectionId),
    true,
    `Missing section ${sectionId} in PortfolioClient.tsx`
  );
}

assert.equal(
  clientCode.includes("#66b8ff"),
  false,
  "Undocumented #66b8ff color found in PortfolioClient.tsx"
);
assert.equal(
  clientCode.includes('role="dialog"') && clientCode.includes('aria-modal="true"'),
  true,
  "Mobile nav overlay must expose dialog semantics"
);

assert.equal(
  clientCode.includes("<pre") || clientCode.includes("<code"),
  false,
  "Code snippet tags (<pre>/<code>) should not appear in PortfolioClient.tsx"
);

// 4. Verify required public media assets exist
for (const assetPath of [
  "public/projects/perpus-3.webp",
  "public/projects/wonderful-indonesia.webp",
  "public/projects/url-phishing.webp",
  "public/projects/stroke-risk-ml.png",
  "public/projects/senorita-hero.webp",
  "public/projects/senorita-screens.webp",
  "public/projects/cimb-screens.webp",
  "public/certificates/cimb-niaga-2nd-place-2025.pdf",
  "public/certificates/hcia-opengauss-v1-2025.jpg",
  "public/certificates/hcia-ai-v4-2025.jpg",
  "public/papers/stroke-risk-prediction-ml-paper.pdf",
  "public/papers/url-phishing-detection-paper.pdf",
  "public/CV-Yoga-Valentino-Samputra.pdf",
  "public/experience/pic-informatika-2026.webp",
  "public/experience/umn-festival-2025.webp",
  "public/experience/fikom-night-2025.webp",
  "public/og-card.png"
]) {
  assert.equal(
    fs.existsSync(path.join(rootDir, assetPath)),
    true,
    `Missing required public asset: ${assetPath}`
  );
}

console.log(
  "PASS: Apple-style portfolio self-checks (em-dash, WCAG AA contrast, section anchors, dialog a11y, public assets) succeeded."
);
