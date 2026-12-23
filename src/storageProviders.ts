import {
  Cloud, CloudCog, Database, FolderTree, HardDrive, KeyRound, Library, Network, Package, Server, Shield, Users, type LucideIcon,
} from 'lucide-react';

export type ArchiveRole = 'Source' | 'Target' | 'Source and target';

/** A place to keep files: one preset of a connector, named so that it reads on its own. */
export interface StorageProvider {
  connector: string;
  preset: string;
  name: string;
  role: ArchiveRole;
  /** Shown when connectorBrands has no mark for the provider. */
  icon: LucideIcon;
}

/** The providers in storage connectors 0.1.3, grouped as in the connector catalog. */
export const providerGroups: { id: string; label: string; icon: LucideIcon; description: string; providers: StorageProvider[] }[] = [
  {
    id: 'cloud', label: 'Cloud', icon: Cloud, description: 'Buckets and containers at public cloud providers.',
    providers: [
      { connector: 's3', preset: 'aws', name: 'Amazon S3', role: 'Target', icon: Cloud },
      { connector: 'gcs', preset: 'gcs', name: 'Google Cloud Storage', role: 'Target', icon: Cloud },
      { connector: 'azure-blob', preset: 'blob', name: 'Azure Blob Storage', role: 'Target', icon: Cloud },
      { connector: 'azure-blob', preset: 'adls-gen2', name: 'Azure Data Lake Storage Gen2', role: 'Target', icon: FolderTree },
      { connector: 's3', preset: 'cloudflare-r2', name: 'Cloudflare R2', role: 'Target', icon: Cloud },
      { connector: 's3', preset: 'backblaze-b2', name: 'Backblaze B2', role: 'Target', icon: Cloud },
      { connector: 's3', preset: 'wasabi', name: 'Wasabi', role: 'Target', icon: Cloud },
      { connector: 's3', preset: 'digitalocean-spaces', name: 'DigitalOcean Spaces', role: 'Target', icon: Cloud },
      { connector: 's3', preset: 'oracle', name: 'Oracle Cloud Object Storage', role: 'Target', icon: Cloud },
      { connector: 's3', preset: 'ibm-cos', name: 'IBM Cloud Object Storage', role: 'Target', icon: Cloud },
      { connector: 's3', preset: 'huawei-obs', name: 'Huawei Cloud OBS', role: 'Target', icon: Cloud },
      { connector: 's3', preset: 'alibaba-oss', name: 'Alibaba Cloud OSS', role: 'Target', icon: Cloud },
      { connector: 's3', preset: 'tencent-cos', name: 'Tencent Cloud COS', role: 'Target', icon: Cloud },
      { connector: 's3', preset: 'gcs', name: 'Google Cloud Storage (HMAC keys)', role: 'Target', icon: Cloud },
    ],
  },
  {
    id: 'self-hosted', label: 'Self-hosted', icon: Server, description: 'S3-compatible object stores you run in your own data centre.',
    providers: [
      { connector: 's3', preset: 'minio', name: 'MinIO', role: 'Target', icon: Server },
      { connector: 's3', preset: 'rustfs', name: 'RustFS', role: 'Target', icon: Server },
      { connector: 's3', preset: 'scality', name: 'Scality', role: 'Target', icon: Server },
      { connector: 's3', preset: 'ceph', name: 'Ceph RGW / Red Hat ODF', role: 'Target', icon: Server },
      { connector: 's3', preset: 'storagegrid', name: 'NetApp StorageGRID', role: 'Target', icon: Server },
      { connector: 's3', preset: 'dell-ecs', name: 'Dell ECS / ObjectScale', role: 'Target', icon: Server },
      { connector: 's3', preset: 'hitachi-hcp', name: 'Hitachi HCP', role: 'Target', icon: Server },
      { connector: 's3', preset: 'cloudian', name: 'Cloudian HyperStore', role: 'Target', icon: Server },
      { connector: 's3', preset: 'custom', name: 'Other S3-compatible', role: 'Target', icon: CloudCog },
    ],
  },
  {
    id: 'files', label: 'Files and disks', icon: HardDrive, description: 'Local directories, and network shares mounted on the host.',
    providers: [
      { connector: 'local', preset: 'local', name: 'Local directory', role: 'Source', icon: HardDrive },
      { connector: 'local', preset: 'nas', name: 'NAS mount', role: 'Source', icon: Server },
      { connector: 'local', preset: 'nfs', name: 'NFS mount', role: 'Source', icon: Server },
      { connector: 'local', preset: 'efs', name: 'Amazon EFS', role: 'Source', icon: Cloud },
      { connector: 'local', preset: 'fsx-lustre', name: 'Amazon FSx for Lustre', role: 'Source', icon: Cloud },
      { connector: 'local', preset: 'fsx-ontap', name: 'Amazon FSx for NetApp ONTAP (NFS)', role: 'Source', icon: Cloud },
      { connector: 'smb', preset: 'smb', name: 'SMB share', role: 'Source', icon: Network },
      { connector: 'smb', preset: 'fsx-windows', name: 'Amazon FSx for Windows File Server', role: 'Source', icon: Cloud },
      { connector: 'smb', preset: 'fsx-ontap', name: 'Amazon FSx for NetApp ONTAP (SMB)', role: 'Source', icon: Cloud },
    ],
  },
  {
    id: 'network', label: 'File servers', icon: Network, description: 'File servers reached directly over SFTP, FTP, WebDAV or SMB, without mounting them.',
    providers: [
      { connector: 'sftp', preset: 'sftp', name: 'SFTP server', role: 'Source and target', icon: KeyRound },
      { connector: 'ftp', preset: 'ftps', name: 'FTPS (explicit TLS)', role: 'Source and target', icon: Network },
      { connector: 'ftp', preset: 'ftps-implicit', name: 'FTPS (implicit TLS)', role: 'Source and target', icon: Network },
      { connector: 'ftp', preset: 'ftp', name: 'FTP (not encrypted)', role: 'Source and target', icon: Network },
      { connector: 'webdav', preset: 'webdav', name: 'WebDAV', role: 'Source and target', icon: Network },
      { connector: 'webdav', preset: 'nextcloud', name: 'Nextcloud', role: 'Source and target', icon: Cloud },
      { connector: 'webdav', preset: 'owncloud', name: 'ownCloud', role: 'Source and target', icon: Cloud },
      { connector: 'smb-client', preset: 'smb-client', name: 'SMB share (direct)', role: 'Source and target', icon: Network },
    ],
  },
  {
    id: 'documents', label: 'Documents', icon: Users, description: 'Document libraries and drives that people share and edit.',
    providers: [
      { connector: 'sharepoint', preset: 'sharepoint', name: 'SharePoint Online', role: 'Source and target', icon: Library },
      { connector: 'sharepoint', preset: 'onedrive', name: 'OneDrive for Business', role: 'Source and target', icon: Cloud },
      { connector: 'google-drive', preset: 'my-drive', name: 'Google Drive', role: 'Source and target', icon: HardDrive },
      { connector: 'google-drive', preset: 'shared-drive', name: 'Google shared drive', role: 'Source and target', icon: Users },
      { connector: 'dropbox', preset: 'personal', name: 'Dropbox', role: 'Source and target', icon: Cloud },
      { connector: 'dropbox', preset: 'business', name: 'Dropbox for teams', role: 'Source and target', icon: Users },
      { connector: 'box', preset: 'box', name: 'Box', role: 'Source and target', icon: Cloud },
      { connector: 'egnyte', preset: 'egnyte', name: 'Egnyte', role: 'Source and target', icon: Cloud },
    ],
  },
  {
    id: 'data', label: 'Big data and HPC', icon: Database, description: 'Lakehouse volumes, Hadoop, and parallel and clustered file systems.',
    providers: [
      { connector: 'local', preset: 'lustre', name: 'Lustre', role: 'Source', icon: Server },
      { connector: 'local', preset: 'spectrum-scale', name: 'IBM Storage Scale (GPFS)', role: 'Source', icon: Server },
      { connector: 'local', preset: 'beegfs', name: 'BeeGFS', role: 'Source', icon: Server },
      { connector: 'local', preset: 'cephfs', name: 'CephFS', role: 'Source', icon: Server },
      { connector: 'local', preset: 'glusterfs', name: 'GlusterFS', role: 'Source', icon: Server },
      { connector: 'databricks', preset: 'volume', name: 'Databricks Unity Catalog', role: 'Source and target', icon: FolderTree },
      { connector: 'databricks', preset: 'dbfs', name: 'Databricks DBFS', role: 'Source and target', icon: HardDrive },
      { connector: 'hdfs', preset: 'webhdfs', name: 'HDFS (WebHDFS)', role: 'Source and target', icon: Server },
      { connector: 'hdfs', preset: 'httpfs', name: 'HDFS (HttpFS)', role: 'Source and target', icon: Network },
      { connector: 'hdfs', preset: 'knox', name: 'HDFS (Apache Knox)', role: 'Source and target', icon: Shield },
      { connector: 'hdfs', preset: 'ezmeral', name: 'HPE Ezmeral Data Fabric (HttpFS)', role: 'Source and target', icon: Server },
    ],
  },
  {
    id: 'tape', label: 'Tape', icon: Package, description: 'Tape volumes for long-term copies.',
    providers: [
      { connector: 'ltfs', preset: 'ltfs', name: 'LTFS tape', role: 'Target', icon: Package },
    ],
  },
];

const providers = providerGroups.flatMap(group => group.providers);
export const providerCount = providers.length;
export const connectorCount = new Set(providers.map(provider => provider.connector)).size;
