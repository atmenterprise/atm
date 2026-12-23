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

## 0.1.3 — Eight new connectors, from SFTP to tape
Date: 2026-12-23
Download: [Connector catalog](https://storage-connectors.appsthatmatter.uk/)
Download: [Release on GitHub](https://github.com/atmenterprise/storage-connectors/releases/tag/v0.1.3)
Summary: Reach file servers without mounting them, three more document platforms, tape, and the parallel file systems behind big data and HPC.

### New connectors
- **`sftp`:** SFTP servers over SSH, with a pinned host key and symbolic-link stubs.
- **`ftp`:** FTP servers over explicit or implicit TLS, or unencrypted.
- **`webdav`:** WebDAV servers, with presets for Nextcloud and ownCloud.
- **`smb-client`:** SMB 2 and 3 shares, without mounting them. Traffic is signed, and encrypted where the server offers it.
- **`dropbox`:** Dropbox accounts and team folders, with uploads checked by content hash.
- **`box`:** Box folders, with chunked, SHA-1-checked uploads.
- **`egnyte`:** Egnyte domains, with chunked, SHA-512-checked uploads.
- **`ltfs`:** Tape, mounted with LTFS, as an archive target.
- All of them except `ltfs` can be an archive source and an archive target.

### New presets
- **`local`:** Amazon EFS, Amazon FSx for Lustre, Amazon FSx for NetApp ONTAP, Lustre, IBM Storage Scale (GPFS), BeeGFS, CephFS and GlusterFS.
- **`smb`:** Amazon FSx for Windows File Server and Amazon FSx for NetApp ONTAP.
- **`hdfs`:** HPE Ezmeral Data Fabric.

## 0.1.2 — More S3-compatible stores
Date: 2026-12-20
Download: [Connector catalog](https://storage-connectors.appsthatmatter.uk/)
Download: [Release on GitHub](https://github.com/atmenterprise/storage-connectors/releases/tag/v0.1.2)
Summary: Fifteen new presets for the `s3` connector, Maven artifacts on Maven Central, and a new licence.

- New `s3` presets for cloud stores: Google Cloud Storage (HMAC keys), Cloudflare R2, Backblaze B2, Wasabi, DigitalOcean Spaces, Oracle Cloud, IBM Cloud, Huawei Cloud OBS, Alibaba Cloud OSS and Tencent Cloud COS.
- New `s3` presets for stores you run yourself: Ceph RGW and Red Hat ODF, NetApp StorageGRID, Dell ECS and ObjectScale, Hitachi HCP, and Cloudian HyperStore.
- The `local`, `smb` and `hdfs` connectors report when each file was last read.
- Maven artifacts are on Maven Central, so they need no extra repository or token.
- The licence is now Apache 2.0.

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
