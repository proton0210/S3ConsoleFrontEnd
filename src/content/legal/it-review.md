# Buckets: review summary for IT and security teams

**Publisher:** ServerlessCreed, Mumbai, India
**Security contact:** [vidit@serverlesscreed.com](mailto:vidit@serverlesscreed.com)
**Prepared:** 18 December 2026, from the [Trust Center](/trust). The Trust Center has the full detail and is the page to cite.

This page answers the questions a reviewer asks first. It says what Buckets has and what it does not have yet.

## What it is

Buckets is a desktop app for Amazon S3 and S3-compatible storage, for macOS, Windows and Linux. Storage requests go directly from the user's computer to the storage provider, signed with the user's own credentials. ServerlessCreed does not proxy them and does not receive AWS keys, tokens or file contents.

## How to install it on managed devices

| System | Channel | Signing and updates |
|---|---|---|
| Windows | [Microsoft Store](https://apps.microsoft.com/detail/9N62S7QSHBDN), or `winget install 9N62S7QSHBDN --source msstore` | Signed and distributed by Microsoft Store, which also manages its updates. |
| macOS | [Downloads page](/downloads), or `brew install --cask proton0210/tap/buckets` | The release job must sign the app with a Developer ID and get it notarized by Apple before a release can be published. |
| Linux | `.deb` from the [downloads page](/downloads) | Packages are not signed yet. |

A direct Windows installer and a portable ZIP are also attached to each GitHub release. They are **not** Authenticode-signed, so use the Microsoft Store edition on managed Windows devices. The Store edition does not include Explorer drives or a bundled rclone; those are only in the direct installer.

Every release's GitHub page lists SHA-256 checksums, a CycloneDX software bill of materials (SBOM) and a packaged-artifact audit. The SBOM lists every bundled component, including Electron, the AWS CLI and rclone.

## What the user's computer connects to

- The storage the user connects: AWS service endpoints, or the S3-compatible endpoint they configure.
- AWS sign-in pages in the browser, for SSO and the AWS CLI browser login.
- GitHub, for update checks. Microsoft Store builds do not make these.
- The ServerlessCreed licensing and account APIs, for the trial, license checks and device registration.
- Addresses the user enters, for Upload from URL, SFTP, WebDAV or FTPS.

The [Trust Center](/trust) has the full table, with what is sent on each connection.

## What ServerlessCreed receives

- Sign-in identity and verified email, through Clerk, and payment or entitlement references.
- A one-way device fingerprint and a device name the user chooses, for license enforcement.
- Folder Sync profile details when the user is signed in: local paths, bucket names, prefixes and status. Never file contents.
- Diagnostics, only when a user turns them on or sends them to support.

It does **not** receive AWS access keys, secret keys, session or SSO tokens, file contents, or full card numbers. The desktop app has no analytics, crash-reporting or usage-tracking SDK.

## Credentials

AWS credentials are resolved on the computer through the standard AWS credential chain. A static profile the user chooses to save goes into the standard shared AWS credentials file, readable by its owner only. Other secrets use the operating system's secure storage.

Buckets can only do what the user's credentials allow. A profile can also be set to read-only inside the app. We recommend short-lived SSO or role credentials and least-privilege IAM policies.

## Licensing

The app checks its trial or license with the ServerlessCreed licensing API (Amazon API Gateway, Mumbai region): when a trial starts, when a license is activated or deactivated, and every 24 hours after that. It sends a one-way device fingerprint and, for a license, the account email and license key.

## What Buckets does not have yet

- An independent penetration test has not yet been completed. One is planned.
- Buckets has not passed an AWS Foundational Technical Review, and no AWS Marketplace listing is claimed.
- No third-party security certification is claimed.
- Support is by email on a best-effort basis, with no contractual response time or uptime commitment.
- The direct Windows installer and the Linux packages are not signed.

## Reporting a vulnerability

Send reports to [vidit@serverlesscreed.com](mailto:vidit@serverlesscreed.com) with the product, the affected version, steps to reproduce and the impact. The [Trust Center](/trust) has the full disclosure policy.

## Questions

If your team has a security questionnaire, send it to the security contact above.
