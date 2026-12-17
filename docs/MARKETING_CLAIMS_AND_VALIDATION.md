# Marketing claims and customer validation

Reviewed September 5, 2026 against desktop source v2.7.12. This is an internal evidence record, not measured customer ROI.

## Claims and evidence

| Topic | Publishable statement | Evidence and boundaries |
|---|---|---|
| URL uploads | Buckets handles downloading and uploading, with resume support | Desktop `urlUploadService.ts` / `stageUrlUpload`, called by `index.ts`: local spool before upload; disk and both network legs required; source resume depends on validators and range support |
| SSO | Integrated IAM Identity Center and profile workflows | Desktop `ssoAuth.ts`, `ssoIPCHandlers.ts`, `cliLoginService.ts`; do not claim exclusivity |
| Recovery | Reconstruct and restore using retained history | Desktop `timeTravelService.ts`: cap is 200,000 scanned version/delete-marker entries; refuse incomplete bulk restores; permanently deleted history cannot be recovered |
| Scanner | Sampled findings for review | Desktop `piiScannerService.ts`: defaults 5,000 objects, 1 MiB sampled each, skip above 50 MiB; optional ACL checks; false negatives/positives possible |
| Inventory | Query imported reports locally | Desktop `inventoryIngestService.ts`: CSV/Parquet imports; not live object state; report generation and imports can incur AWS charges |
| Cost | Estimates and billed-data views have different coverage | Standard-tier estimate excludes other charges; Cost Explorer needs permissions, reporting time and tags for bucket attribution |
| Drop Zones | Upload pages backed by signed S3 POST policies | Desktop `dropZonesService.ts`: multiple type choices and file count are page-only checks; saved signed pages are not revoked by deleting the hosted page |
| Windows | Website routes users to Microsoft Store | `src/app/downloads/page.tsx`; this does not establish signing of separate GitHub installers |

Positioning (September 26, 2026): the website does not compare Buckets with other products. Do not name other clients, publish comparison tables, or add "vs" / "alternative" pages or keywords; describe what Buckets does and the value it brings. Retired /vs/* URLs permanently redirect to the homepage. Do not change an article's publication date when updating it; update lastModified instead.

Positioning update (October 13, 2026, pending owner sign-off): market-gap plan item D4 reverses the September 26 rule for five head-to-head blog posts: `content/buckets-vs-{cyberduck,cs-browser,transmit,aws-console,sandcrab}.mdx`, linked from `best-s3-desktop-client-2026`. The rules for them:
- Every competitor fact must come from the plan's cited sources (vendor pages, public issue trackers).
- Every page shows "Verified 13 Oct 2026" and has a "Choose <competitor> if…" section.
- Where we could not verify a competitor capability, the page says "see the vendor's documentation" instead of claiming it is absent.
- The retired `/vs/*` redirects are unchanged.

If the owner keeps the September rule, delete those five files and the "Comparing Buckets with other tools" section. Re-verify competitor prices before changing lastModified.

Desktop telemetry (October 13, 2026): the unused `posthog-js` dependency was removed from the desktop app. The Trust Center's "No telemetry in the desktop app" section lists every desktop network connection and is enforced by `check:trust-center`. Keep the claim scoped to the desktop app; this website uses Google Analytics and Reddit and X conversion pixels.

Homepage hero (December 18, 2026, owner decision): the headline is fixed again and the jobs are tabs. This replaces the rotating headline and the fixed line "More productive than the CLI" described in the two November 21 entries below; where they disagree, this entry wins. Reason: three visitors asked why to use Buckets over the CLI or a free S3 browser, and a rotating headline showed each of them one feature instead of the claim. Rules:
- Headline: "The S3 jobs you'd script, with a review step." Two lines, neither wraps at any width (measured on the live page: line one is 516 px at the largest size, 248 px at the smallest). Only "review step." carries the accent colour.
- "Review step" is true of the changes the subhead names (a Time Travel restore, a prefix rename, a money-leaks lifecycle fix) and of agent writes. Do not widen it to "every change" or "anything": a plain upload or delete has a confirmation, not a plan. The subhead says "Before a restore, a rename or a lifecycle fix runs, you see the plan."
- "More productive than the CLI" is no longer shown. Do not bring it back beside this headline: the page now tells CLI users to keep the CLI for what they have scripted.
- Tabs come in two rows, "Most days" and "A few times a year". The labels are positioning, not measured usage; do not attach a number or a percentage to them.
- Tab labels: "Debug a 403", not "Fix a 403" (Auth Doctor reports, it does not guarantee a cause); "Find cost leaks", not "cut" or "save" (savings stay "estimated"). The other pain, fix, "Instead of" and outcome lines are unchanged from November 21 and keep their rules.
- The money-leaks slide carries "AWS connections only".
- The AI-agents slide is no longer in the hero (it is still in the Tour). `/?wow=agents` and `/?wow=presign` now open the first slide. Ids: time-travel, folder-move, money-leaks, search, transfers, auth-doctor. The first slide is time-travel.
- Choosing a tab stops the slides advancing. The Pause button, pause on hover and focus, and the reduced-motion behaviour are unchanged.
- The download button names the visitor's system after the page loads ("Download for macOS"). On a phone it reads "Send the link to my computer" and opens the share sheet, or a mail draft, with the downloads link. The site collects nothing from it.
- The install command beside the price (Homebrew on macOS, winget on Windows) repeats the downloads page; change both together.
- "Try it without having to trust us": three lines, each a fact that must stay true. (1) Install channels are those on the downloads page; "no signup, no card" holds while the trial starts on first launch without an account. (2) Read-only per profile is opt-in in Operate → Guardrails (desktop 2.9.1 and later); "can only do what your keys allow" and "they stay on your machine" are the Trust Center's statements. (3) The three reviewed changes are the ones named above. Do not add a code-signing claim here until the Windows direct installer is signed and notarization is confirmed for the current macOS release.
- The block's link, "Check it yourself: every connection Buckets makes", goes to the Trust Center's outbound-connections table. Keep that table current with each desktop release.
- The Time Travel slide is framed on the date field and the "Recent change windows" (the click box is the first window, measured from the light screenshot: x 50–498, y 496–594 of 2048 × 1664), not on the red "Restore entire bucket" button. The outcome chip's "412" is the "412 deleted" in that window. The dark screenshot has the same bounds to within 2 px.
- The presign slide is replaced by "Move between buckets" (owner, December 18, 2026: presigning is a single CLI command, which argued the CLI user's case; the owner asked for moving objects to be shown). It shows the "Bucket and cross-profile transfer" dialog (`crosstransfer` screenshot, captured the same day from the app with the sample data) after its preflight, framed on the six passed checks, "Selected route: Direct inside AWS", the cross-account note and "Review cost and start", which carries the click box (x 77.84 %, y 90.5 %, w 17.76 %, h 4.09 % of the dialog, read from the page; identical in the dark shot). The chip's "6 checks" are the six rows in the picture. "Nothing is deleted until its copy is verified" is the operation "Move after verification" (the cost review says "Verified source objects will be deleted after each successful copy"). Both sides in the picture are AWS accounts: do not word this slide as a move between storage providers, which is not verified. The "one click" allowance for the presign slide no longer applies to the hero.
- The tab rows put each row's label above its tabs at every width, so a longer label cannot push one row out of line with the other.
- The first screen names no other S3 client.
- Events: `hero_download_clicked` also carries `os`; new events `hero_send_link_clicked` and `hero_trust_clicked`.

"Why Buckets" section, objection questions and IT review summary (December 18, 2026, owner: "all"): added after three visitors asked why to use Buckets over the CLI or a free S3 browser, and whether an IT department would allow it. Rules:
- The section (`why-not.tsx`, id `why`, directly under the hero) has three cards: the CLI, a free S3 browser, the S3 console. Each says what that tool is good at before where it runs out. Keep that order; the section exists to be believed.
- It names no other S3 client. "A free S3 browser" is a category. The only comparison it links is the console post.
- The CLI card acknowledges `--dryrun`. Do not write that the CLI "cannot preview" a change; say what the preview lacks (request counts, cost).
- Cost findings are marked "AWS connections". Search is "across the buckets in an account". The restore line says it needs versioning. Drives are not mentioned here, because the answer differs by Windows edition (next rule but one).
- "Don't buy Buckets if…" stays. Do not soften it into a feature list.
- FAQ order: the three objection questions come first (CLI, free browsers, IT review), then the two provider questions, then the rest. The "free S3 browsers" answer says a free browser is enough for browsing; keep that sentence.
- Windows has two editions and the site must not blur them. The Microsoft Store edition is signed by Microsoft and is the default everywhere (hero, downloads button, winget). It has no Explorer drives (`cloudFilesBridge.ts` turns them off under `process.windowsStore`) and no bundled rclone. The direct installer has both and is not Authenticode-signed.
- Downloads page: the Store comes first. The direct installer is linked once, below it, as the way to get Explorer drives, with "not code-signed yet" and "SmartScreen" beside the link; `check:trust-center` fails without those words. The Scoop command stays off the page: it installs the same unsigned build with no label. (The owner first chose to remove the direct installer, then asked for a call on Explorer drives; this is that call. Removing the link again is safe, but then also remove every Explorer-drive claim.)
- Explorer drives are always written as "Explorer drives with the direct Windows installer" (`providers.ts` `EVERYWHERE`, the FAQ, `/s3-compatible`). "Finder and Explorer drives" on its own is no longer allowed while the Store edition lacks them. The generated user guide still says a Finder or Explorer drive "needs no installs at all" without the Store exception; fix that in the desktop guide source, not here.
- Signing wording on the downloads page and the IT review summary repeats the Trust Center: macOS builds are signed with a Developer ID and notarized, the Store edition is signed by Microsoft, Linux packages are not signed, the direct Windows installer is not Authenticode-signed. Never describe an unsigned artifact as signed.
- IT review summary (`/trust/it-review`, `src/content/legal/it-review.md`): a restatement of the Trust Center for reviewers. Every fact in it must also be true in `trust.md`; change both together. It keeps its "What Buckets does not have yet" list (no penetration test, no FTR, no certification claimed, best-effort support, unsigned artifacts). `check:trust-center` pins those lines.
- Publisher line: "ServerlessCreed, Mumbai, India" (owner's wording). It is not presented as a registered company name or a registered office; do not add "Pvt Ltd", "Inc." or a street address without the owner's documents.
- Event: `hero_why_clicked`.

Homepage hero (November 21, 2026): the first screen no longer has one fixed headline. The headline rotates with the pains described below, one per slide. Rules for the headlines:
- Two lines, each at most about 23 characters, so neither wraps at any screen width; the last words of line two carry the accent colour.
- A headline states the outcome and must stay true with the fix line under it: "Roll the bucket back past the bad deploy" needs versioning (the fix line says so), "Grep every bucket from one box" searches object keys within one account and is not regular-expression search, "Debug a 403 without the guesswork" is what Auth Doctor reports, not a guarantee of a cause.
- Do not say "one click" for a restore; Time Travel has a review step.
- No other S3 client is named, so the September 26 rule still holds.
- Fixed line under the product name (owner decision, November 21, 2026): "More productive than the CLI". This is a positioning claim, not a measured result; the "Instead of" command on each slide is the support for it. Do not attach a number (hours, percent, "10x") without a measured study, per the rule on assumed savings below.
- `NEXT_PUBLIC_HERO_VARIANT` is retired. `hero_download_clicked` now carries `wow`, the id of the slide showing when the button was clicked.

Homepage hero pains (November 21, 2026, replaces the pain reel section): the pains now rotate inside the hero (`hero-pains.tsx`). Per slide a headline, one pain and its fix show together, and beside them the real screenshot for that fix is framed on the control, the cursor clicks it and an outcome chip appears. A slide lasts 3.5 seconds. Rules for it:
- Each line must be readable in that time: about ten words.
- One motion per side: the text fades as one block, and the picture has only the cursor click and the outcome.
- The moves are animated screenshots, not recordings of the app. Do not call them videos or recordings.
- Every outcome chip repeats a figure visible in its screenshot (sample data) and the picture is captioned "Shown with the app's sample data". Change the chip if the screenshot changes.
- Savings are "estimated"; search is "every bucket in the account" (cross-account search is a separate reviewed scan); Time Travel says it needs versioning.
- It names no other S3 client.
- Audience (November 21, 2026): the hero is written for developers. The eyebrow reads "The S3 desktop client for developers", the pains are ones met at a terminal, and each slide shows "Instead of" with the command it replaces.
- Every "Instead of" command must be a real, runnable form of an AWS CLI or shell command, shortened only with placeholders (`b`, `key`, `prod`, `…`). It shows what a developer would reach for; it is not claimed to be a complete equivalent of the feature.
- "One click" is allowed on the presign slide only: copying the URI, the ARN and creating a presigned URL are each one button in the inspector.
- The AI-agents slide names Claude Code and Cursor as MCP clients, as the Tour already does. Do not imply a partnership or endorsement.
- The Drop Zones slide was dropped from the hero as a consultant use case; Drop Zones is still covered in the Tour.
- The click box on each screenshot is measured from the screenshot's pixels (`box` in `hero-pains.tsx`). Re-measure it whenever a screenshot is replaced; do not place it by eye.
- It pauses on hover and focus, has a Pause button, and shows each slide's end state without motion for visitors who ask for reduced motion.
- `/?wow=<id>` opens on one slide and stays there, for outreach links. Ids: agents, auth-doctor, time-travel, search, presign, folder-move, money-leaks.
- `wow-reel.tsx` is no longer used on the homepage.

Storage providers (December 11, 2026): the site no longer presents Buckets as AWS-only. The homepage has a Providers section (`providers.tsx`) under the hero showcase, the hero says "Amazon S3, plus presets for Cloudflare R2, Backblaze B2, Wasabi, MinIO and 14 more" (not "works with": a preset exists for each, but only three self-hosted servers are tested), and `/s3-compatible` lists every preset with its capability matrix. Rules:
- Provider facts come only from `src/lib/providers.ts`, which reads `src/content/providers.generated.json`. That file is generated from the desktop registry (`s3Console/packages/main/src/compatibleProviders.ts`) by `npm run sync:providers`. Run it whenever a desktop release changes a preset or a capability, then `npm run test:providers`. Never type a capability claim into a page by hand.
- A capability status is what the provider documents, as recorded in the app. It is not our test result. Say "supports" or "documents"; never "tested with" for a hosted provider.
- "Tested" is allowed only for the self-hosted servers in the desktop nightly compatibility suite: MinIO, Garage and SeaweedFS (`NIGHTLY_TESTED`). The suite covers create, put, get, head, list, copy, delete, batch delete, multipart, presigned GET, tagging and versioning where supported.
- The named list is the owner's: 13 hosted (Cloudflare R2, Backblaze B2, Wasabi, DigitalOcean Spaces, Hetzner, Scaleway, OVHcloud, Akamai/Linode, Oracle Cloud, IDrive e2, Tigris, Storj, Supabase) and 5 self-hosted (MinIO, Garage, Ceph, SeaweedFS, RustFS), plus custom endpoints. The app's Google Cloud Storage (XML API) preset is not named: it has not been tested against a live bucket. R2's EU and FedRAMP presets are folded into R2. Counts ("14 more", "13 presets") are computed, not typed.
- Do not say "every S3 provider", "all S3-compatible providers" or "20+ providers". The approved umbrella phrase is "Amazon S3, and any S3-compatible storage", which the custom endpoint makes true for connecting, not for every feature.
- Do not say "works on every connection" or "works on every provider" (owner review, December 11, 2026: only MinIO, Garage and SeaweedFS are tested; the hosted providers and the features below have never been run against a real account). The everyday-work list (`EVERYWHERE`) is headed "standard S3 calls" and is always shown with `EVERYWHERE_NOTE`, which says where it is tested. The list holds only what the desktop guide or code backs for compatible endpoints: browse, upload, download, preview, edit in place, Finder and Explorer drives, presigned links where the provider supports them, AI agent access over MCP, and Time Travel where versioning is supported. Drop Zones are not on the list: they need browser form uploads, which Cloudflare R2 and Backblaze B2 do not accept. The desktop change that explains this in the app (and does the same for Time Travel without versioning) was made on December 11, 2026 and is not released yet; until it ships, do not write that the app hides or explains these two features. The generated user guide (`src/content/docs/docs.generated.json`) was regenerated the same day and already describes this, transfers between providers and the provider-aware lifecycle editor: deploy that file together with the desktop release that contains them, not before. Folder Sync, cross-provider transfers and Global Object Search are not claimed for compatible endpoints until verified.
- Name the AWS-only tools wherever compatible storage is pitched: IAM Identity Center sign-in, Cost Explorer and money leaks, CloudFront, Lambda, Athena, Inventory, CloudWatch metrics, replication, event notifications, IAM policies and Block Public Access. Scope lines such as "AWS connections only" stay.
- Provider names are plain text, never logos, and every page that lists them carries the trademark line ("Provider names are trademarks of their owners…"). No partnership or endorsement is implied.
- `scripts/test-providers.mjs` (part of `verify:prebuild`) fails the build on the owner's list changing silently, on an unknown provider id, on a phrase from the banned list above, and on `/s3-compatible` or `/docs` leaving the middleware's public routes.

## Positioning and pricing

Target hypothesis: consultants and small platform teams who manage S3 across accounts every week. Validate this hypothesis with paying users before treating it as established demand.

Current individual pricing (updated September 25, 2026) is $5/month, $49/year, and $99 lifetime; Team is $49/seat/year (the Yearly price per seat, repriced October 5, 2026 from $99) with a three-seat minimum. Existing entitlement behavior is unchanged. Lifetime receipts are one-time cash, not MRR. Low hosting costs do not eliminate support and maintenance costs.

Do not publish assumed hours saved, guaranteed recovery time, avoided-incident savings, or a fixed return on investment. If illustrating a calculation, label every input as hypothetical. Prefer measured results with context and customer permission.

## Customer validation protocol

1. Recruit 5–10 people with a recurring S3 task. Record role, task, frequency, current tool and baseline effort; avoid storing credentials or sensitive object names.
2. Observe the same task in Buckets. Include setup, review, retries and failures in the measurement.
3. Ask whether they will pay the advertised price. Record actual paid conversion separately from stated interest.
4. Check whether the workflow is still used at days 30 and 60, and why users stop.
5. Report cohort sizes, observation dates and limitations. Publish a named case study only with permission.

Track installation success, first successful transfer, repeated weekly use and trial-to-paid conversion with defined denominators. Use customer sessions and existing permitted data first; this change adds no desktop telemetry, analytics events, or customer outreach.

## Work outside the frontend

- Desktop release owner: configure Windows publisher signing and timestamping, verify final installer/application signatures, fail public direct-download releases on failed verification, and check clean-machine installation and updates. Signing credentials/provider setup are required; a website statement cannot complete this work.
- Desktop product owner: prioritize authentication, transfers and data safety; validate which advanced workflows paying users use before expanding them. Website progressive disclosure does not change desktop navigation or recovery behavior.
- Frontend deployment owner: use the existing Amplify pipeline. Required Clerk, licensing and billing configuration must be available for a full build and authenticated preview. Do not replace authentication with a development bypass.
- Public metadata: `NEXT_PUBLIC_PRODUCT_DESCRIPTION` overrides the source fallback. Review that non-secret Amplify setting for the same claims before release; suggested copy (December 11, 2026): "Buckets by ServerlessCreed is a desktop client for Amazon S3 and S3-compatible storage such as Cloudflare R2, Backblaze B2, Wasabi and MinIO, on Mac, Windows, and Linux. Browse, transfer and share files across accounts and providers. Free 14-day trial, no credit card."
