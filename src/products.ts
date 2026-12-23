const base = import.meta.env.BASE_URL;
export const productsUrl = `${base}products/`;
export const openMarkdownUrl = `${base}openmarkdown/`;
export const koonjUrl = `${base}koonj/`;
export const koonjDownloadUrl = `${koonjUrl}download/`;
export const langbraidUrl = `${base}langbraid/`;
export const storageConnectorsUrl = `${base}storage-connectors/`;
export const releasesUrl = `${base}releases/`;
export const blogUrl = `${base}blog/`;

export const statusLabels = { available: 'Available now', soon: 'Coming soon' } as const;
export type ProductStatus = keyof typeof statusLabels;

export const products = [
  {
    id: 'markdown',
    name: 'OpenMarkdown',
    url: openMarkdownUrl,
    icon: `${openMarkdownUrl}images/openmarkdown-logo.svg`,
    status: 'available' as ProductStatus,
    category: 'Markdown for AI agents',
    summary: 'A free browser Markdown editor that Claude Code, Codex and Cursor can work in, with live file sync and five export formats.',
  },
  {
    id: 'koonj',
    name: 'Koonj',
    url: koonjUrl,
    icon: `${koonjUrl}koonj-mark.svg`,
    status: 'available' as ProductStatus,
    category: 'File lifecycle management',
    summary: 'Catalog files across local, NAS and S3 storage, archive what’s cold, and recall it from the console, a file manager or an AI assistant.',
  },
  {
    id: 'langbraid',
    name: 'LangBraid',
    url: langbraidUrl,
    icon: `${langbraidUrl}langbraid-mark.png`,
    status: 'available' as ProductStatus,
    category: 'AI agent framework for Java',
    summary: 'Build LLM agents in Java that call tools, pause for approval, survive a crash and explain every step, with Claude, OpenAI, Gemini, Ollama or Hugging Face.',
  },
  {
    id: 'storage-connectors',
    name: 'Storage connectors',
    url: storageConnectorsUrl,
    icon: `${storageConnectorsUrl}storage-connectors-mark.svg`,
    status: 'available' as ProductStatus,
    category: 'Storage connectors for Java and Koonj',
    summary: 'Signed, installable Java connectors for disks, file servers, S3, Google Cloud, Azure, SharePoint, Google Drive, Dropbox, Box, Databricks, HDFS and tape, behind one small API.',
  },
] as const;

export type Product = (typeof products)[number];
