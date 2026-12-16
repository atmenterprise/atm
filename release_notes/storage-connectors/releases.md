# Storage connectors releases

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

## 0.1.1 — SharePoint, Google Drive, Databricks and HDFS
Date: 2026-12-12
Download: [Connector catalog](https://storage-connectors.appsthatmatter.uk/)
Download: [Release on GitHub](https://github.com/atmenterprise/storage-connectors/releases/tag/v0.1.1)
Summary: Four new connectors, so Koonj and your Java applications can reach collaboration suites and data platforms as well as disks and object stores.

### New connectors
- **`sharepoint`:** SharePoint Online and OneDrive for Business through Microsoft Graph, with QuickXorHash-checked uploads.
- **`google-drive`:** Google Drive folders and shared drives, with resumable, MD5-checked uploads.
- **`databricks`:** Unity Catalog volumes and DBFS, with a token or an OAuth service principal.
- **`hdfs`:** HDFS through WebHDFS, HttpFS or Knox, with Kerberos (SPNEGO).
- Each of the four can be an archive source and an archive target.

### Improvements
- Connector cards in the catalog show each storage provider’s icon.

## 0.1.0 — First release
Date: 2026-12-11
Download: [Connector catalog](https://storage-connectors.appsthatmatter.uk/)
Download: [Release on GitHub](https://github.com/atmenterprise/storage-connectors/releases/tag/v0.1.0)
Summary: Installable, reusable storage connectors for Java, behind one small API, shipped as signed bundles.

- Connectors for local directories, NAS and NFS (`local`), SMB shares (`smb`), Amazon S3 and S3-compatible stores (`s3`), Google Cloud Storage (`gcs`), and Azure Blob Storage and ADLS Gen2 (`azure-blob`).
- One SPI, `storage-connector-api`, in pure Java 21 with no dependencies, and a conformance kit that every connector passes.
- Signed `.connector.zip` bundles and a signed catalog index, each bundle loaded in its own class loader.
- A public catalog page listing every connector and version, with its SHA-256, signer and download.
