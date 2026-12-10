# Koonj releases

<!--
How to add a release (newest at the top):

## <version> — <short title>
Date: YYYY-MM-DD
Download: [Link label](https://…)        ← one line per download link
Summary: One sentence shown under the title (optional).

- Bullet points, **bold**, `code` and [links](https://…) are supported.
  - Indent two spaces for a sub-point.

### Optional group heading (for example Improvements or Fixes)
- More bullets.

Push to main and the release appears on /releases/ automatically.
-->

## 0.1.1 — Refreshed console and multi-arch bundle
Date: 2026-12-08
Download: [Install or upgrade Koonj](https://www.appsthatmatter.uk/koonj/download/)
Download: [Upgrade guide](https://koonj-docs.appsthatmatter.uk/cli/overview)
Summary: A redesigned console, more accurate job progress, and a release bundle for both x64 and ARM machines.

### Improvements
- **Refreshed console:** the Koonj UI is rebuilt on Radix UI, Tailwind CSS, shadcn/ui and TanStack for a faster, more consistent experience.
- **Accurate transfer totals:** archive and recall jobs now count the selected files before processing starts, so progress and totals are right from the start.
- **Multi-arch release bundle:** the CLI release bundle now covers both x64 (amd64) and ARM (arm64), including Apple Silicon and ARM servers.

### Upgrade
- Already running 0.1.0? Run `koonj upgrade` to move to 0.1.1.

## 0.1.0 — First release
Date: 2026-11-30
Download: [koonj CLI 0.1.0 on GitHub](https://github.com/atmenterprise/koonj-cli/releases/tag/0.1.0)
Download: [Install guide](https://www.appsthatmatter.uk/koonj/download/)
Summary: The first public release of Koonj: catalog your files, archive what’s cold to S3, and recall it when you need it.

### Storage
- **Sources:** local disks, NAS mounts and SMB / CIFS shares.
- **Targets:** Amazon S3 and S3-compatible object storage, including S3 Glacier storage classes.

### Key features
- **Archival** with Copy (keep the original) or Purge (free the disk and leave an archive link).
- **Recall** archived files from the console, back to their original location.
- **Transparent recall over FUSE:** open an archived file in Finder, Windows Explorer or a Linux file manager and Koonj brings it back.
- **Integrity checks:** SHA-256 checksums on both sides of every transfer, recorded in lineage.

### Install
- The **koonj CLI** installs the whole stack with Docker Compose on macOS, Linux or Windows.
- Binaries for macOS (Apple Silicon and Intel), Linux (x64 and arm64) and Windows x64, with `SHA256SUMS.txt`.
- Also available with Node.js 22+: `npm install -g @appsthatmatter/koonj`.
