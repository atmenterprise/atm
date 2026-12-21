---
title: "Introducing Koonj: know your data, archive cold files, and bring them back"
date: 2026-12-08
excerpt: Your disks and buckets are full of files that outlived their projects. Koonj shows you what you have, archives what's cold and brings it back when you need it.
cover: introducing-koonj.jpg
coverAlt: The Koonj logo, a crane in flight on a yellow tile
tags: [Koonj, Product launch, Open source, Data management, Storage]
substack: https://appsthatmatter.substack.com/p/introducing-koonj
techSpaghetti: https://tech-spaghetti.com/2026/12/08/introducing-koonj-know-your-data-archive-cold-files-and-bring-them-back-when-you-need-them/
---

A project ends and its folder stays on the NAS, just in case. Capacity keeps growing, nobody can say what is safe to move, and deleting feels risky, so everything stays.

[Koonj](/koonj/) is our open-source data catalog and tiered storage archival platform, built to fix that.

## Highlights

- **Discover:** scan local directories, NAS and SMB mounts, and S3-compatible storage into one searchable catalog. Scans read metadata only.
- **Classify:** each project sets its own hot, warm and cold thresholds, so everyone can see what nobody has touched in months.
- **Archive:** move cold files to object storage, with every transfer verified by SHA-256.
- **Recall:** open an archived file from Finder or Windows Explorer as if it never left.

> The name comes from a faithful messenger that carries things across vast distances and reliably returns home.

The full article also covers the built-in MCP server, running Koonj in your own environment, and who it's for.
