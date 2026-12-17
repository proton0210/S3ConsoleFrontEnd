#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (relativePath) => fs.readFileSync(path.join(root, relativePath), "utf8");
const files = {
  trust: read("src/content/legal/trust.md"),
  marketplace: read("src/content/legal/marketplace-eula.md"),
  privacy: read("src/content/legal/privacy.md"),
  itReview: read("src/content/legal/it-review.md"),
  downloads: read("src/app/downloads/page.tsx"),
  middleware: read("src/middleware.ts"),
  sitemap: read("src/app/sitemap.ts"),
  navigation: read("src/components/sections/footer.tsx"),
  securityTxt: read("public/.well-known/security.txt"),
  marketplaceFulfillment: read("src/app/marketplace/route.ts"),
  marketplaceClaim: read("src/app/api/marketplace/claim/route.ts"),
  marketplaceStatusApi: read("src/app/api/marketplace/status/route.ts"),
  marketplaceRegistrationForm: read("src/app/marketplace/complete/marketplace-registration-form.tsx"),
};

const failures = [];
const requireText = (file, label, value) => {
  if (!file.toLowerCase().includes(value.toLowerCase())) failures.push(`${label} is missing: ${value}`);
};

[
  "not yet passed an AWS Foundational Technical Review",
  "do not currently claim the AWS Marketplace",
  "What ServerlessCreed collects",
  "What we do not collect",
  "Vulnerability disclosure policy",
  "at least 400 days",
  "independent penetration test",
  "not yet been completed",
  // Desktop no-telemetry statement: it must stay scoped to the desktop app and
  // keep disclosing the connections the app does make.
  "No telemetry in the desktop app",
  "This statement covers the **desktop app only**",
  "Google Analytics",
  "GitHub Releases",
  "ServerlessCreed licensing API",
  "one-way device fingerprint",
  "Folder Sync metadata",
  "/api/legal/current-versions",
  "not** Authenticode-signed",
  "Spell-check dictionaries",
  "SFTP, WebDAV, or FTPS",
  "unused copy of the `posthog-js` library",
].forEach((value) => requireText(files.trust, "Trust Center", value));

[
  "not represented here as currently available through AWS Marketplace",
  "one-time Marketplace registration token is consumed server-side",
  "Dodo Payments subscription is a separate billing source",
].forEach((value) => requireText(files.marketplace, "Marketplace EULA", value));
["Amazon Web Services", "Clerk", "DODO Payments", "Resend"].forEach((value) =>
  requireText(files.privacy, "Privacy Policy", value),
);
requireText(files.middleware, "Public routes", '"/trust"');
// The IT review summary restates the Trust Center for reviewers. It must stay
// public, and it must keep saying what is unsigned, untested and not held.
requireText(files.middleware, "Public routes", '"/trust/(.*)"');
requireText(files.sitemap, "Sitemap", "/trust/it-review");
[
  "ServerlessCreed, Mumbai, India",
  "not** Authenticode-signed",
  "penetration test has not yet been completed",
  "Packages are not signed yet",
  "No third-party security certification is claimed",
].forEach((value) => requireText(files.itReview, "IT review summary", value));
requireText(files.trust, "Trust Center", "ServerlessCreed, Mumbai, India");
// December 18, 2026: the Microsoft Store edition is the Windows default. The
// direct installer is the only edition with Explorer drives, so it may be
// linked, but never without saying it is not code-signed. Scoop installs the
// same unsigned build without a label, so it stays off the page.
if (/Buckets-windows-x64\.exe/i.test(files.downloads)) {
  requireText(files.downloads, "Downloads page (direct Windows installer)", "not code-signed yet");
  requireText(files.downloads, "Downloads page (direct Windows installer)", "SmartScreen");
}
if (/scoop install/i.test(files.downloads)) {
  failures.push("Downloads page must not offer the Scoop package (unsigned build, no label)");
}
requireText(files.itReview, "IT review summary", "does not include Explorer drives");
requireText(files.middleware, "Public routes", '"/marketplace-eula"');
requireText(files.middleware, "Public routes", '"/marketplace"');
requireText(files.sitemap, "Sitemap", "/trust");
requireText(files.sitemap, "Sitemap", "/marketplace-eula");
requireText(files.navigation, "Navigation", 'href: "/trust"');
requireText(files.securityTxt, "security.txt", "Contact: mailto:vidit@serverlesscreed.com");
requireText(files.securityTxt, "security.txt", "/trust#vulnerability-disclosure");
requireText(files.marketplaceFulfillment, "Marketplace fulfillment", "x-amzn-marketplace-token");
requireText(files.marketplaceFulfillment, "Marketplace fulfillment", "/v2/marketplace/fulfillment");
requireText(files.marketplaceFulfillment, "Marketplace fulfillment", "httpOnly: true");
requireText(files.marketplaceClaim, "Marketplace claim", "/v2/marketplace/register");
requireText(files.marketplaceStatusApi, "Marketplace status API", "/v2/marketplace/status");
requireText(files.marketplaceRegistrationForm, "Marketplace registration", "/api/marketplace/claim");
if (/cookies\.set\([^\n]*registrationToken/.test(files.marketplaceFulfillment)) {
  failures.push("AWS Marketplace registration token must never be written to a cookie");
}

if (failures.length > 0) {
  console.error("Trust Center contract check failed:");
  failures.forEach((failure) => console.error(` - ${failure}`));
  process.exit(1);
}
console.log("Trust Center public-content contracts passed.");
