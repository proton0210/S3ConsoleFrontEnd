/**
 * Checks for the storage-provider content (src/lib/providers.ts, the generated
 * provider data and the pages that use them).
 *
 *   node --test scripts/test-providers.mjs
 *
 * When the desktop checkout is next to this repo (../s3Console), or
 * BUCKETS_DESKTOP_REGISTRY points at its compatibleProviders.ts, the generated
 * JSON is also compared with the desktop registry. In CI without the desktop
 * source, that one test is skipped.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { OUTPUT, buildData, loadRegistry } from "./sync-providers.mjs";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(readFileSync(OUTPUT, "utf8"));

/** Load src/lib/providers.ts as plain JavaScript, with its JSON import resolved. */
async function loadSiteProviders() {
  const source = readFileSync(path.join(root, "src/lib/providers.ts"), "utf8").replace(
    'import data from "@/content/providers.generated.json";',
    `import data from ${JSON.stringify(pathToFileURL(OUTPUT).href)} with { type: "json" };`
  );
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  const dir = mkdtempSync(path.join(tmpdir(), "buckets-site-providers-"));
  try {
    const file = path.join(dir, "providers.mjs");
    writeFileSync(file, outputText);
    return await import(pathToFileURL(file).href);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const site = await loadSiteProviders();
const STATUSES = new Set(["supported", "partial", "unsupported", "unknown"]);

test("generated data has a full, valid matrix for every provider", () => {
  assert.match(data.desktopVersion, /^\d+\.\d+\.\d+/);
  assert.equal(data.capabilities.length, 12);
  assert.ok(data.awsOnlyCapabilities.length > 0);
  for (const p of data.providers) {
    for (const c of data.capabilities) {
      assert.ok(STATUSES.has(p.matrix[c]?.status), `${p.id}.${c} has no valid status`);
      if (p.matrix[c].status === "partial") assert.ok(p.matrix[c].note, `${p.id}.${c} is partial without a note`);
    }
    assert.match(p.documentationUrl, /^https:\/\//, `${p.id} has no documentation URL`);
  }
});

test("the website names exactly the owner's provider list", () => {
  assert.deepEqual(
    site.HOSTED_PROVIDERS.map((p) => p.name),
    [
      "Cloudflare R2", "Backblaze B2", "Wasabi", "DigitalOcean Spaces", "Hetzner", "Scaleway", "OVHcloud",
      "Akamai / Linode", "Oracle Cloud", "IDrive e2", "Tigris", "Storj", "Supabase",
    ]
  );
  assert.deepEqual(site.SELF_HOSTED_PROVIDERS.map((p) => p.name), ["MinIO", "Garage", "Ceph", "SeaweedFS", "RustFS"]);
  assert.ok(!site.COMPATIBLE_PROVIDERS.some((p) => p.id === "google-cloud-storage"), "GCS is untested; keep it off the site");
  assert.ok(site.HOSTED_PROVIDERS.every((p) => p.kind === "hosted"));
  assert.ok(site.SELF_HOSTED_PROVIDERS.every((p) => p.kind === "self-hosted"));
});

test("every listed provider exists in the desktop data and says what to enter", () => {
  const ids = new Set(data.providers.map((p) => p.id));
  for (const p of site.COMPATIBLE_PROVIDERS) {
    assert.ok(ids.has(p.id), `${p.id} missing from providers.generated.json`);
    assert.ok(p.youEnter.length > 3, `${p.id} has no "you enter" text`);
  }
});

test("counts and short lists are derived, not typed", () => {
  assert.equal(site.MORE_COUNT, site.COMPATIBLE_PROVIDERS.length - site.FEATURED_NAMES.length);
  assert.equal(site.MORE_COUNT, 14);
  assert.deepEqual(site.FEATURED_NAMES, ["Cloudflare R2", "Backblaze B2", "Wasabi", "MinIO"]);
  assert.equal(site.joinNames(["A"]), "A");
  assert.equal(site.joinNames(["A", "B", "C"]), "A, B and C");
});

test("the everyday-work list always travels with its scope note", () => {
  assert.match(site.EVERYWHERE_NOTE, /MinIO, Garage and SeaweedFS/);
  assert.match(site.EVERYWHERE_NOTE, /during the trial/);
  for (const file of ["src/components/sections/providers.tsx", "src/app/s3-compatible/page.tsx"]) {
    const text = readFileSync(path.join(root, file), "utf8");
    assert.match(text, /EVERYWHERE\.map/, `${file} no longer shows the list`);
    assert.match(text, /\{EVERYWHERE_NOTE\}/, `${file} shows the list without its scope note`);
  }
});

test("only self-hosted servers in the nightly suite are called tested", () => {
  const selfHosted = new Set(site.SELF_HOSTED_PROVIDERS.map((p) => p.id));
  assert.deepEqual([...site.NIGHTLY_TESTED], ["minio", "garage", "seaweedfs"]);
  for (const id of site.NIGHTLY_TESTED) assert.ok(selfHosted.has(id), `${id} is not a self-hosted preset`);
});

const registryPath =
  process.env.BUCKETS_DESKTOP_REGISTRY ?? path.resolve(root, "../s3Console/packages/main/src/compatibleProviders.ts");

test("generated data matches the desktop registry", { skip: !existsSync(registryPath) && "desktop source not present" }, async () => {
  const registry = await loadRegistry(registryPath);
  const expected = buildData(registry, data.desktopVersion);
  assert.deepEqual(expected.providers, data.providers, "Run: node scripts/sync-providers.mjs");
  assert.deepEqual(expected.capabilities, data.capabilities);
  assert.deepEqual(expected.awsOnlyCapabilities, data.awsOnlyCapabilities);
});

function* sourceFiles(dir) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) yield* sourceFiles(full);
    else if (/\.(tsx?|mdx?)$/.test(name)) yield full;
  }
}

test("website copy makes no provider claim the evidence does not support", () => {
  const banned = [
    // Hosted providers are configured from their documentation, never tested by us.
    /\btested (?:with|on|against) (?:Cloudflare|R2|Backblaze|B2|Wasabi|DigitalOcean|Hetzner|Scaleway|OVH|Akamai|Linode|Oracle|IDrive|Tigris|Storj|Supabase)/i,
    // Not every S3 provider has a preset, and not every feature works everywhere.
    /\bevery S3 provider\b/i,
    /\ball S3[- ]compatible providers\b/i,
    /\b(?:all|every) features? works? (?:with|on) (?:every|all|any) provider/i,
    /\b20\+ (?:compatible )?providers\b/i,
    // Everyday work is tested on three self-hosted servers, not on every provider.
    /\bworks? on every (?:connection|provider)\b/i,
    /\bon every connection\b/i,
    // A preset exists for every listed provider; "works with" would claim more than that.
    /\bworks with\b[^.\n]{0,80}\b(?:Cloudflare|R2|Backblaze|Wasabi|MinIO)\b/i,
    /\bofficial(?:ly)? (?:partner|supported by) (?:Cloudflare|Backblaze|Wasabi|DigitalOcean)/i,
  ];
  const offenders = [];
  for (const file of sourceFiles(path.join(root, "src"))) {
    const text = readFileSync(file, "utf8");
    for (const re of banned) if (re.test(text)) offenders.push(`${path.relative(root, file)}: ${re}`);
  }
  assert.deepEqual(offenders, []);
});

test("the providers page is public and listed in the sitemap", () => {
  const middleware = readFileSync(path.join(root, "src/middleware.ts"), "utf8");
  assert.match(middleware, /"\/s3-compatible"/);
  assert.match(middleware, /"\/docs\/\(\.\*\)"/, "the user guide must stay public");
  const sitemap = readFileSync(path.join(root, "src/app/sitemap.ts"), "utf8");
  assert.match(sitemap, /\/s3-compatible`/);
});
