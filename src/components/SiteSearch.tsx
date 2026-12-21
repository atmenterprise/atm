import { useState } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogTitle } from './ui/dialog';
import { Tooltip } from './ui/tooltip';
import { posts } from '../blog';
import { blogUrl, koonjDownloadUrl, koonjUrl, langbraidUrl, openMarkdownUrl, productsUrl, releasesUrl, storageConnectorsUrl } from '../products';

const home = import.meta.env.BASE_URL;
const entries = [
  { title: 'OpenMarkdown by Apps That Matter', url: openMarkdownUrl, description: 'Free Markdown editor built for AI agents and web browsers, with live preview, export and sharing.', keywords: 'formatting toolbar markdown pdf html download open source ai agent mcp claude code codex cursor file sync desktop' },
  { title: 'Koonj', url: koonjUrl, description: 'Catalog, archive, and recall files across local, NAS, SMB, and S3-compatible storage.', keywords: 'Amazon S3 Glacier MinIO NAS SMB FUSE file lifecycle archive recall storage tiering catalog lineage checksum mcp ai open source' },
  { title: 'Download Koonj', url: koonjDownloadUrl, description: 'Install Koonj with the koonj CLI on macOS, Linux, or Windows. Docker is the only prerequisite.', keywords: 'install installer cli docker compose release documentation docs' },
  { title: 'LangBraid', url: langbraidUrl, description: 'An open-source Java framework for AI agents that pause for approval, survive crashes and explain every step.', keywords: 'java llm ai agent framework tools approval human in the loop durable resume crash claude openai gemini ollama hugging face opentelemetry postgres testing open source langchain4j spring' },
  { title: 'Storage connectors', url: storageConnectorsUrl, description: 'Signed, installable Java storage connectors for Koonj and your own apps, with a public catalog.', keywords: 'storage connector catalog bundle plugin java spi s3 gcs google cloud azure blob adls sharepoint onedrive google drive databricks hdfs smb nas koonj signed open source' },
  { title: 'Release notes', url: releasesUrl, description: 'What’s new in Koonj, OpenMarkdown, LangBraid and storage connectors, with download links for every release.', keywords: 'releases changelog version update new download whats new improvements' },
  { title: 'Blog', url: blogUrl, description: 'Highlights from our writing on AI, data and the products we build.', keywords: 'articles posts substack tech spaghetti writing news' },
  { title: 'Products', url: productsUrl, description: 'Browse all Apps That Matter products.', keywords: 'software tools' },
  { title: 'How we build', url: home + '#capabilities', description: 'The AI, data, and software foundations behind our products.', keywords: 'services analytics cloud development ai data engineering' },
  { title: 'About us', url: home + '#about', description: 'Meet the team behind Apps That Matter.', keywords: 'founder Rishu Shrivastava' },
  { title: 'Contact', url: home + '#contact', description: 'Book a call or email us about your project.', keywords: 'sales support meeting' },
];
// Posts only show up once someone searches, so the browse list stays short.
const postEntries = posts.map(post => ({ title: post.title, url: post.url, description: post.excerpt, keywords: `blog ${post.tags.join(' ')}` }));

export default function SiteSearch({ onOpen }: { onOpen: () => void }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const terms = query.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const results = (terms.length ? [...entries, ...postEntries] : entries).filter(({ title, description, keywords }) => {
    const text = `${title} ${description} ${keywords}`.toLocaleLowerCase();
    return terms.every(term => text.includes(term));
  });

  return (
    <>
      <Tooltip content="Search" side="bottom">
        <Button type="button" variant="ghost" size="icon" aria-haspopup="dialog" onClick={() => { onOpen(); setOpen(true); }}>
          <Search aria-hidden="true" />
          <span className="sr-only">Search</span>
        </Button>
      </Tooltip>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent closeLabel="Close search" aria-describedby={undefined} className="top-[10vh] max-h-[80dvh] max-w-2xl translate-y-0">
          <div className="border-b border-hairline px-6 pb-4 pt-6">
            <DialogTitle className="text-sm font-medium tracking-normal text-faint">Search the site</DialogTitle>
            <label className="mt-3 flex items-center gap-3">
              <Search size={22} className="shrink-0 text-faint" aria-hidden="true" />
              <input
                type="search"
                autoFocus
                aria-label="Search products and pages"
                placeholder="Search products and pages"
                value={query}
                onChange={event => setQuery(event.target.value)}
                className="w-full border-0 bg-transparent p-0 font-display text-2xl font-semibold tracking-[-.02em] text-ink outline-none placeholder:text-[#c7c7cc] [&::-webkit-search-cancel-button]:appearance-none"
              />
            </label>
          </div>
          <div className="overflow-y-auto px-3 pb-4 pt-3">
            <p className="m-0 px-3 pb-2 text-xs font-medium text-faint" role="status">{terms.length ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : 'Browse products and pages'}</p>
            {results.length ? (
              <ul className="m-0 grid list-none gap-0.5 p-0">
                {results.map(({ title, url, description }) => (
                  <li key={url}>
                    <a href={url} onClick={() => setOpen(false)} className="group flex items-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-surface focus-visible:bg-surface">
                      <span className="grid min-w-0 flex-1 gap-0.5">
                        <strong className="text-[15px] font-semibold text-ink">{title}</strong>
                        <span className="text-[13px] leading-snug text-muted">{description}</span>
                      </span>
                      <ChevronRight size={16} className="shrink-0 text-faint transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : <p className="m-0 px-3 py-6 text-[15px] text-muted">Try a product name or a topic like Markdown, archiving, or contact.</p>}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
