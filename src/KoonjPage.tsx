import CoffeeLink, { coffeeUrl } from './components/CoffeeLink';
import ProductNav, { ProductBrand, productNavLink, productNavMobileLink } from './components/ProductNav';
import { Badge } from './components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './components/ui/dropdown-menu';
import { Button } from './components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/accordion';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { useEffect, useRef, useState } from 'react';
import {
  Activity, Archive, ChevronDown, Coffee, History, ArchiveRestore, ArrowRight, ArrowUpRight, Bell, BookOpen, Bot, CalendarDays, Check, Cloud, Container, Copy,
  Download, FileCheck2, FileText, Fingerprint, FolderOpen, FolderTree, Gauge, Github, HardDrive, KeyRound, Laptop, Layers, LifeBuoy,
  ListChecks, LoaderCircle, Lock, Mail, MailCheck, Monitor, Network, PackageCheck, Pause, RotateCcw, ScanSearch, Server, ShieldCheck,
  Snowflake, Sparkles, Terminal, Thermometer, Users, Workflow,
} from 'lucide-react';
import { SiteFooter } from './components/SiteChrome';
import { privacyUrl } from './legalUrls';
import BookingDialog, { bookingUrl } from './components/BookingDialog';
import { koonjDownloadUrl, koonjUrl, releasesUrl, storageConnectorsUrl } from './products';
import './koonj.css';

const assets = `${koonjUrl}images/`;
const docs = 'https://koonj-docs.appsthatmatter.uk';
const doc = (path: string) => `${docs}${path}`;
const cliRepo = 'https://github.com/atmenterprise/koonj-cli';
const releases = `${cliRepo}/releases`;
const latestAsset = (name: string) => `${releases}/latest/download/${name}`;
const email = 'atmenterprise23@gmail.com';
// Koonj-only subscriber list. Submissions go to this Formspree form and nowhere else.
const formspreeUrl = 'https://formspree.io/f/xrpqvozv';
const subscribedKey = 'atm-koonj-subscriber';
const subscribeUrl = `${koonjDownloadUrl}#kj-subscribe`;

type Page = 'overview' | 'download';

const navLinks = [
  ['kj-tour', 'Tour'],
  ['kj-features', 'Features'],
  ['kj-recall', 'Recall'],
  ['kj-ai', 'AI & MCP'],
  ['kj-security', 'Security'],
  ['kj-faq', 'FAQ'],
] as const;
// The desktop bar shows the first few sections; the rest sit in the “More” menu.
const primaryNavCount = 4;

/* ---------- Shared pieces ---------- */

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);
  return <button type="button" className="kj-copy" aria-label={label} onClick={() => {
    void navigator.clipboard?.writeText(text).then(() => setCopied(true), () => setCopied(false));
  }}>
    {copied ? <Check size={14} aria-hidden="true"/> : <Copy size={14} aria-hidden="true"/>}
    <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
  </button>;
}

function CodeBlock({ code, label, prompt = '$' }: { code: string; label: string; prompt?: string }) {
  return <div className="kj-code">
    <pre><code>{code.split('\n').map((line, index) => <span key={index} className={line.trim().startsWith('#') ? 'kj-code-comment' : undefined}>
      {line.trim().startsWith('#') || !prompt ? null : <i aria-hidden="true">{prompt} </i>}{line}{'\n'}
    </span>)}</code></pre>
    <CopyButton text={code.split('\n').filter(line => !line.trim().startsWith('#')).map(line => line.replace(/\s+#.*$/, '')).join('\n')} label={label}/>
  </div>;
}

function KoonjHeader({ page }: { page: Page }) {
  const href = (id: string) => `${koonjUrl}#${id}`;

  return <ProductNav
    brand={<ProductBrand logo={`${koonjUrl}koonj-mark.svg`} name="Koonj" tagline="BY APPS THAT MATTER"/>}
    brandHref={koonjUrl}
    brandLabel="Koonj by Apps That Matter, product overview"
    label="Koonj"
    mobileLabel="Koonj mobile"
    links={<>
      {navLinks.slice(0, primaryNavCount).map(([id, label]) => <a key={id} className={productNavLink} href={href(id)}>{label}</a>)}
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger className={`${productNavLink} group inline-flex items-center gap-1 border-0 bg-transparent outline-none data-[state=open]:text-ink`}>
          More <ChevronDown size={13} aria-hidden="true" className="transition-transform duration-200 group-data-[state=open]:rotate-180"/>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-[14rem]">
          <DropdownMenuLabel>On this page</DropdownMenuLabel>
          {navLinks.slice(primaryNavCount).map(([id, label]) => <DropdownMenuItem key={id} asChild><a href={href(id)}>{label}</a></DropdownMenuItem>)}
          <DropdownMenuSeparator/>
          <DropdownMenuItem asChild><a href={`${releasesUrl}?product=koonj`}><History size={16} className="text-faint" aria-hidden="true"/> Release notes</a></DropdownMenuItem>
          <DropdownMenuItem asChild><a href={docs} target="_blank" rel="noreferrer"><BookOpen size={16} className="text-faint" aria-hidden="true"/> Documentation <span aria-hidden="true" className="ml-auto text-faint">↗</span></a></DropdownMenuItem>
          <DropdownMenuItem asChild><a href={coffeeUrl} target="_blank" rel="noreferrer"><Coffee size={16} className="text-faint" aria-hidden="true"/> Buy us a coffee <span aria-hidden="true" className="ml-auto text-faint">↗</span></a></DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>}
    actions={<>
      {page === 'download'
        ? <Button asChild size="sm"><a href={subscribeUrl}>Get updates <Bell aria-hidden="true"/></a></Button>
        : <Button asChild size="sm"><a href={koonjDownloadUrl}>Download <Download aria-hidden="true"/></a></Button>}
    </>}
    mobileLinks={close => <>
      {navLinks.map(([id, label]) => <a key={id} className={productNavMobileLink} href={href(id)} onClick={close}>{label}</a>)}
      <a className={productNavMobileLink} href={koonjDownloadUrl} onClick={close}><Download aria-hidden="true"/> Download</a>
      <a className={productNavMobileLink} href={`${releasesUrl}?product=koonj`} onClick={close}>Release notes</a>
      <a className={productNavMobileLink} href={docs} target="_blank" rel="noreferrer" onClick={close}><BookOpen aria-hidden="true"/> Documentation ↗</a>
      <CoffeeLink className={productNavMobileLink} onClick={close}/>
    </>}
  />;
}

function AvailableNow() {
  return <Badge tone="positive"><span className="size-1.5 rounded-full bg-[#30d158]" aria-hidden="true"/>Available now</Badge>;
}

/* ---------- Overview page ---------- */

const storageProviders = ['Local disks', 'NAS mounts', 'SMB / CIFS shares', 'Amazon S3', 'S3 Glacier', 'MinIO', 'Scality', 'RustFS', 'LocalStack', 'Any S3-compatible endpoint'];

const stats = [
  { value: '~15 min', label: 'from an empty machine to a verified archive and recall' },
  { value: '8', label: 'storage provider types, from local disks to S3-compatible object stores' },
  { value: 'SHA-256', label: 'checksums on both sides of every transfer, recorded in lineage' },
  { value: '12', label: 'MCP tools for Claude, Cursor, Windsurf and your own agents' },
];

const lifecycle = [
  { icon: ScanSearch, step: 'Discover', text: 'Scan local directories, NAS and SMB mounts, and S3 buckets into one searchable catalog. Scans read metadata only; your files stay where they are.' },
  { icon: Thermometer, step: 'Classify', text: 'Each project sets its own HOT, WARM and COLD thresholds, so you can see at a glance what nobody has touched in months.' },
  { icon: Archive, step: 'Archive', text: 'Copy files to S3-compatible storage, or Purge them to free the disk. Every transfer is checksum-verified before anything is removed.' },
  { icon: ArchiveRestore, step: 'Recall', text: 'Bring files back from the console, from Windows Explorer or macOS Finder, or by asking your AI assistant.' },
];

const tour = [
  { id: 'home', label: 'Home', image: 'home.jpg', height: 809, title: 'Your storage at a glance', text: 'Reclaimed space, archived volume, cataloged files and live transfers on one screen, with recent jobs a click away.' },
  { id: 'catalog', label: 'Catalog', image: 'catalog.jpg', height: 809, title: 'One explorer for every location', text: 'Browse mounted storage and S3 buckets side by side. Sort by size, storage state, temperature and integrity, then star, tag or archive in bulk.' },
  { id: 'storage', label: 'Storage status', image: 'storage-status.jpg', height: 804, title: 'Capacity and savings you can show', text: 'Compare cataloged footprint by tier, check connectivity and free space on every location, and estimate what archiving saves each month.' },
  { id: 'connections', label: 'Connections', image: 'management.jpg', height: 610, title: 'Register storage in minutes', text: 'Add a mounted path or a bucket, choose whether it is a source, a target or both, and test the connection before you save it.' },
  { id: 'projects', label: 'Projects', image: 'projects.jpg', height: 610, title: 'Workspaces for every team', text: 'Each project has its own storage, catalog, jobs and policies. Invite members by email and switch projects from the top bar.' },
  { id: 'mcp', label: 'MCP & AI', image: 'mcp.jpg', height: 804, title: 'Built for AI assistants', text: 'See which tools your token can use, generate a personal access token, and copy ready-made configuration for Claude Desktop, Cursor and Windsurf.' },
] as const;

const features = [
  { icon: FolderTree, title: 'Unified catalog and explorer', text: 'A hierarchical inventory across mounted and object storage, with search, stars, tags and name-value properties on files and folders.' },
  { icon: Archive, title: 'Copy or Purge archiving', text: 'Copy keeps the original. Purge replaces it with a zero-byte archive link after a verified upload, freeing the space without breaking paths.' },
  { icon: Workflow, title: 'Distributed transfer workers', text: 'RabbitMQ-dispatched workers you can scale out. Archive and recall run in parallel, and path reservations stop overlapping jobs from colliding.' },
  { icon: Pause, title: 'Full job control', text: 'Pause, resume, stop and restart jobs at safe checkpoints. Partial failures are reported per file so you can retry only what failed.' },
  { icon: Snowflake, title: 'Cold storage aware', text: 'Choose the S3 storage class per archive, including Glacier Flexible Retrieval and Deep Archive. Koonj starts restores and reports the provider’s estimate.' },
  { icon: Fingerprint, title: 'Lineage and integrity', text: 'Every move is recorded with source, destination, job ID and SHA-256 for both sides. Export a folder checksum report as CSV.' },
  { icon: Bell, title: 'Notifications and alerts', text: 'Route job completions, failures and quota warnings to email, Slack, Microsoft Teams or HMAC-signed webhooks.' },
  { icon: Activity, title: 'Observability built in', text: 'Optional OpenObserve stack with OTLP logs, metrics and traces, plus quota and license monitoring for your own limits.' },
  { icon: Network, title: 'REST API for everything', text: 'Every console operation is available under /api/v1, scoped per project, with the same permission checks as the console.' },
];

const inspectorTabs = [
  { id: 'metadata', label: 'Metadata', image: 'metadata.jpg', height: 900, text: 'Path, size, timestamps, storage state and temperature for any file, wherever it lives.' },
  { id: 'lineage', label: 'Lineage', image: 'lineage.jpg', height: 900, text: 'Every transfer with its source, destination, job ID and matching SHA-256 checksums.' },
  { id: 'properties', label: 'Properties', image: 'properties.jpg', height: 813, text: 'Tags and name-value properties you can attach to files and folders, and search on later.' },
] as const;

const recallStages = [
  { label: 'Archived', detail: '0 B on disk · archive link', icon: Cloud },
  { label: 'Recalling from S3', detail: 'High-priority recall · verifying SHA-256', icon: LoaderCircle },
  { label: 'Ready', detail: '4.2 MB restored · checksum verified', icon: FileCheck2 },
] as const;

const aiPrompts = [
  { ask: 'Find cold files under projects/2023/ and summarise the five largest folders.', tool: 'search_catalog_files', result: 'Found 1,284 COLD files · top 5 folders total 212 GB' },
  { ask: 'Archive the largest one to the archive bucket with Copy. Tell me the job ID.', tool: 'queue_archive', result: 'Job 7f3c… queued · Copy · STANDARD storage class' },
  { ask: 'Is that job finished? Show me any errors.', tool: 'get_job_status', result: 'COMPLETED · 18,402 files · 0 failed · all checksums match' },
  { ask: 'When was contracts/2022/acme-msa.pdf archived, and do the checksums match?', tool: 'get_file_lineage', result: 'Copied to S3 on 26 Nov · source and destination SHA-256 match' },
  { ask: 'Restore it to its original location. If it’s in Glacier, tell me when it’ll be ready.', tool: 'queue_recall', result: 'Restore requested · provider estimate 3–5 hours' },
  { ask: 'Give me a storage report: what’s reachable, how full it is, and what archiving has saved.', tool: 'get_storage_status', result: '2 locations online · 47.8 GB free of 500 GB · 400.8 MB archived' },
] as const;

const aiClients = ['Claude Desktop', 'Cursor', 'Windsurf', 'Python & LangChain', 'Any MCP client'];

const roles = [
  { role: 'Admin', code: 'KOONJ_ADMIN', text: 'Full access, including projects, storage administration, job controls and Purge.' },
  { role: 'Operator', code: 'KOONJ_OPERATOR', text: 'Catalog, scan, archive with Copy, recall, job controls and storage status.' },
  { role: 'Viewer', code: 'KOONJ_VIEWER', text: 'Home and a read-only catalog. Their AI assistant can search, but not move files.' },
];

const useCases = [
  { icon: HardDrive, title: 'Shared drives that are always full', text: 'Move inactive project folders to object storage and give working storage back to current work, without breaking the paths people use.' },
  { icon: FolderOpen, title: 'Finished work that comes back', text: 'Old deliverables, media and case files can be reopened from a file manager years later. Koonj recalls them on first read.' },
  { icon: ListChecks, title: 'Proof that nothing was lost', text: 'Checksums and lineage show what moved, where it went and that it arrived intact, for every file and every job.' },
  { icon: Cloud, title: 'Cheaper tiers, without the scripts', text: 'Use S3 storage classes, including Glacier, with restores and recall handled for you instead of hand-written sync jobs.' },
];

const docLinks = [
  { icon: Sparkles, title: 'Quickstart', text: 'Archive and recall your first file in about 15 minutes.', href: doc('/quickstart') },
  { icon: Layers, title: 'Core concepts', text: 'Projects, connections, the catalog, jobs and archive links.', href: doc('/concepts') },
  { icon: Server, title: 'Architecture', text: 'Every service, how they communicate, and how transfers run.', href: doc('/architecture') },
  { icon: Terminal, title: 'koonj CLI', text: 'Install, configure, upgrade and back up Koonj.', href: doc('/cli/overview') },
  { icon: HardDrive, title: 'Transparent recall', text: 'Set up the FUSE gateway and SMB share.', href: doc('/installation/recall-gateway') },
  { icon: Bot, title: 'AI assistants', text: 'Connect Claude Desktop, Cursor or Windsurf.', href: doc('/guides/ai-assistants') },
];

const faqs = [
  { q: 'Does Koonj copy my files when it scans?', a: 'No. A scan records metadata such as path, size, timestamps and attributes. File contents only move when you run an archive or a recall.' },
  { q: 'What’s the difference between Copy and Purge?', a: 'Copy uploads and verifies the file and leaves the original in place. Purge also replaces the verified source with a small archive link to free disk space. Only administrators can Purge by default.' },
  { q: 'Can people open archived files without the console?', a: 'Yes. The transparent recall gateway presents archive links as regular files over FUSE and SMB, so opening a file in Windows Explorer, macOS Finder or a Linux file manager recalls it. On a workstation, koonj mount does the same.' },
  { q: 'Where are storage credentials kept?', a: 'Koonj prefers workload identity, so many deployments store no keys at all. Stored access keys are encrypted with AES-256-GCM under an AWS KMS or local wrapping key, and are never returned through the API.' },
  { q: 'Does it run on Apple Silicon, ARM servers and Windows?', a: 'Yes. Koonj images are published for linux/amd64 and linux/arm64. On Windows, use Docker Desktop with the WSL 2 backend and Linux containers.' },
  { q: 'What’s the largest file Koonj can archive?', a: 'Multipart uploads support objects up to 625 GiB, subject to your storage provider’s limits.' },
  { q: 'Is Koonj free?', a: 'Koonj and the koonj CLI are open source under the GNU General Public License version 2 only. For deployment help, custom integrations or a support agreement, contact Apps That Matter.' },
];

function HeroVisual() {
  return <div className="kj-hero-visual">
    <figure className="kj-hero-shot">
      <img src={`${assets}home.jpg`} width="1600" height="809" alt="Koonj Home showing reclaimed storage, cataloged files, recent activity and an archive transfer in progress"/>
    </figure>
    <div className="kj-lineage-card" aria-hidden="true">
      <div className="kj-lineage-top"><FileText size={16}/><span><strong>REC_180000.dav</strong><small>1.2 MB · local-drive → localstack</small></span></div>
      <dl>
        <div><dt>Source</dt><dd>02fc1e03…c39dd9acaf</dd></div>
        <div><dt>Archive</dt><dd>02fc1e03…c39dd9acaf</dd></div>
      </dl>
      <span className="kj-verified"><ShieldCheck size={14}/> Checksums match</span>
    </div>
    <div className="kj-hero-terminal" aria-hidden="true">
      <div><span>● ● ●</span><span>~ · koonj</span></div>
      <ol>
        <li><b>$</b> koonj install</li>
        <li className="kj-dim">✓ Release verified · secrets generated</li>
        <li className="kj-dim">✓ 9 services healthy</li>
        <li className="kj-ok">Koonj is running at http://localhost</li>
      </ol>
    </div>
  </div>;
}

function ProductTour() {
  const [id, setId] = useState<(typeof tour)[number]['id']>(tour[0].id);
  const current = tour.find(item => item.id === id) ?? tour[0];

  return <Tabs className="kj-tour" value={id} onValueChange={value => setId(value as typeof id)}>
    <div className="kj-tour-tabs">
      <TabsList aria-label="Koonj console screens">
        {tour.map(item => <TabsTrigger key={item.id} value={item.id}>{item.label}</TabsTrigger>)}
      </TabsList>
    </div>
    <TabsContent value={current.id} className="kj-tour-panel">
      <div className="kj-tour-copy">
        <h3>{current.title}</h3>
        <p>{current.text}</p>
      </div>
      <figure className="kj-window">
        <div className="kj-window-bar" aria-hidden="true"><span><i/><i/><i/></span><span>localhost · Koonj console</span><span/></div>
        <img key={current.id} src={`${assets}${current.image}`} width="1600" height={current.height} alt={`Koonj ${current.label} screen. ${current.text}`} loading="lazy"/>
      </figure>
    </TabsContent>
  </Tabs>;
}

function Inspector() {
  const [id, setId] = useState<(typeof inspectorTabs)[number]['id']>('lineage');
  const current = inspectorTabs.find(item => item.id === id) ?? inspectorTabs[1];

  return <section className="kj-wrap kj-section kj-inspector" aria-labelledby="kj-inspector-heading">
    <div>
      <span className="kj-eyebrow"><Fingerprint size={13} aria-hidden="true"/> Lineage and integrity</span>
      <h2 id="kj-inspector-heading">Every file has a history. <span>Koonj keeps it.</span></h2>
      <p>Open any file in the Metadata inspector to see where it lives today, every transfer it has been through, and the checksums that prove it arrived intact. Purge only replaces a source after a verified archive.</p>
      <Tabs className="kj-segment" value={id} onValueChange={value => setId(value as typeof id)}>
        <TabsList aria-label="Inspector view">
          {inspectorTabs.map(tab => <TabsTrigger key={tab.id} value={tab.id}>{tab.label}</TabsTrigger>)}
        </TabsList>
      </Tabs>
      <p className="kj-segment-note" aria-live="polite">{current.text}</p>
    </div>
    <figure className="kj-inspector-shot">
      <img key={current.id} src={`${assets}${current.image}`} width="845" height={current.height} alt={`Koonj Metadata inspector, ${current.label} tab. ${current.text}`} loading="lazy"/>
    </figure>
  </section>;
}

function RecallDemo() {
  const [stage, setStage] = useState(0);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);
  const open = () => {
    timers.current.forEach(window.clearTimeout);
    setStage(1);
    timers.current = [window.setTimeout(() => setStage(2), 1800)];
  };
  const current = recallStages[stage];
  const StageIcon = current.icon;

  return <div className="kj-recall-demo">
    <div className="kj-fm">
      <div className="kj-fm-bar" aria-hidden="true"><span><i/><i/><i/></span><span><HardDrive size={13}/> Projects share (K:) › contracts › 2022</span></div>
      <div className="kj-fm-head" aria-hidden="true"><span>Name</span><span>Size on disk</span><span>Status</span></div>
      <ul className="kj-fm-rows">
        <li aria-hidden="true"><span><FileText size={15}/> acme-nda.pdf</span><span>1.1 MB</span><span className="kj-chip">On disk</span></li>
        <li className={`kj-fm-target kj-stage-${stage}`}>
          <span><FileText size={15} aria-hidden="true"/> acme-msa.pdf</span>
          <span>{stage === 2 ? '4.2 MB' : '0 B'}</span>
          <span className="kj-chip" aria-live="polite"><StageIcon size={13} aria-hidden="true" className={stage === 1 ? 'kj-spin' : undefined}/> {current.label}</span>
        </li>
        <li aria-hidden="true"><span><FileText size={15}/> globex-sow.docx</span><span>0 B</span><span className="kj-chip"><Cloud size={13}/> Archived</span></li>
      </ul>
      <div className="kj-fm-foot">
        <span>{current.detail}</span>
        <button type="button" onClick={stage === 2 ? () => setStage(0) : open} disabled={stage === 1}>
          {stage === 2 ? <><RotateCcw size={14} aria-hidden="true"/> Reset demo</> : <><FolderOpen size={14} aria-hidden="true"/> Open acme-msa.pdf</>}
        </button>
      </div>
    </div>
    <p className="kj-demo-note">Interactive illustration. Recall time depends on file size, network and storage class.</p>
  </div>;
}

function AiExplorer() {
  const [index, setIndex] = useState(0);
  const prompt = aiPrompts[index];

  return <div className="kj-ai-explorer">
    <ol className="kj-ai-prompts" aria-label="Example requests">
      {aiPrompts.map((item, i) => <li key={item.tool}>
        <button type="button" aria-pressed={i === index} onClick={() => setIndex(i)}><span>{String(i + 1).padStart(2, '0')}</span>{item.ask}</button>
      </li>)}
    </ol>
    <div className="kj-ai-panel" aria-live="polite">
      <span className="kj-kicker">You ask your assistant</span>
      <p className="kj-quote">“{prompt.ask}”</p>
      <div className="kj-ai-log" key={prompt.tool}>
        <span className="kj-kicker">MCP tool call</span>
        <code><b>⏺</b> koonj · {prompt.tool}</code>
        <code className="kj-dim">⎿ {prompt.result}</code>
      </div>
      <p className="kj-ai-note"><ShieldCheck size={15} aria-hidden="true"/> Runs with your Koonj permissions, in the token’s project only.</p>
    </div>
  </div>;
}

function Overview({ onBook }: { onBook: () => void }) {
  return <>
    <section className="kj-wrap kj-hero" aria-labelledby="kj-headline">
      <div className="kj-hero-grid">
        <div>
          <div className="kj-hero-tags"><AvailableNow/><span className="kj-badge"><Sparkles size={13} aria-hidden="true"/> Open source · Self-hosted</span></div>
          <h1 id="kj-headline">Archive cold files. <em>Bring them back the moment you need them.</em></h1>
          <p>Koonj catalogs every file across your local, NAS, SMB and S3 storage, moves what nobody is using to cheaper object storage, and recalls it on demand: from the console, from Windows Explorer or macOS Finder, or by asking your AI assistant.</p>
          <div className="kj-actions">
            <Button asChild size="lg"><a href={koonjDownloadUrl}>Download Koonj <Download aria-hidden="true"/></a></Button>
            <a className="kj-link" href={docs} target="_blank" rel="noreferrer"><BookOpen size={16}/> Read the docs <ArrowUpRight size={15}/></a>
          </div>
          <ul className="kj-assurances">
            <li><Check size={14} aria-hidden="true"/> Runs on your own machine or servers</li>
            <li><Check size={14} aria-hidden="true"/> Every transfer verified with SHA-256</li>
            <li><Check size={14} aria-hidden="true"/> One-command install with Docker</li>
          </ul>
        </div>
        <HeroVisual/>
      </div>
    </section>

    <section className="kj-strip" aria-label="Supported storage">
      <div className="kj-wrap">
        <span>Works with</span>
        <ul>{storageProviders.map(item => <li key={item}>{item}</li>)}</ul>
        <a className="kj-strip-more" href={storageConnectorsUrl}>More with storage connectors →</a>
      </div>
    </section>

    <section className="kj-wrap kj-stats" aria-label="Koonj in numbers">
      {stats.map(stat => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
    </section>

    <section className="kj-lifecycle" aria-labelledby="kj-lifecycle-heading">
      <div className="kj-wrap kj-section">
        <div className="kj-heading">
          <div><span className="kj-eyebrow">How it works</span><h2 id="kj-lifecycle-heading">From working storage to archive.<br/><span>And back again.</span></h2></div>
          <p>Koonj is named after the crane that carries things across vast distances and always returns home. Your files do the same.</p>
        </div>
        <ol className="kj-steps">
          {lifecycle.map(({ icon: Icon, step, text }, i) => <li key={step}>
            <span className="kj-step-index">0{i + 1}</span>
            <Icon size={24} strokeWidth={1.6} aria-hidden="true"/>
            <h3>{step}</h3>
            <p>{text}</p>
          </li>)}
        </ol>
      </div>
    </section>

    <section className="kj-wrap kj-section" id="kj-tour" aria-labelledby="kj-tour-heading">
      <div className="kj-heading">
        <div><span className="kj-eyebrow"><Monitor size={13} aria-hidden="true"/> Product tour</span><h2 id="kj-tour-heading">A console your whole team can use.</h2></div>
        <p>Pick a screen to see how Koonj looks and works. These are real screenshots from the Koonj web console.</p>
      </div>
      <ProductTour/>
    </section>

    <section className="kj-features" id="kj-features" aria-labelledby="kj-features-heading">
      <div className="kj-wrap kj-section">
        <div className="kj-heading">
          <div><span className="kj-eyebrow">Features</span><h2 id="kj-features-heading">Built for real storage estates.<br/><span>Not just a sync script.</span></h2></div>
          <p>Everything you need to find, move and prove what happened to your files, at any scale.</p>
        </div>
        <div className="kj-feature-grid">
          {features.map(({ icon: Icon, title, text }) => <article key={title}>
            <Icon className="kj-feature-icon" size={22} aria-hidden="true"/>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="kj-dark" id="kj-recall" aria-labelledby="kj-recall-heading">
      <div className="kj-wrap kj-section kj-recall">
        <div>
          <span className="kj-eyebrow"><HardDrive size={13} aria-hidden="true"/> Transparent recall</span>
          <h2 id="kj-recall-heading">Archived files stay exactly where people expect them.</h2>
          <p>When you archive with Purge, Koonj replaces each file with an archive link that uses no data blocks. The recall gateway shows those links as normal files. Open one, and Koonj recalls it, verifies it and hands it over.</p>
          <ul className="kj-checks">
            <li><Check size={15} aria-hidden="true"/><span><strong>Windows Explorer, macOS Finder and Linux</strong> through a FUSE gateway with an optional read-only SMB share.</span></li>
            <li><Check size={15} aria-hidden="true"/><span><strong>No sign-in prompts.</strong> The gateway authenticates as a service account, so opening a file just works.</span></li>
            <li><Check size={15} aria-hidden="true"/><span><strong>On a workstation,</strong> <code>koonj mount</code> mounts the catalog as drive K: on Windows or ~/Koonj on macOS and Linux.</span></li>
            <li><Check size={15} aria-hidden="true"/><span><strong>Glacier-aware.</strong> For cold storage classes, Koonj starts the restore and reports the provider’s estimate.</span></li>
          </ul>
          <a className="kj-link kj-light-link" href={doc('/installation/recall-gateway')} target="_blank" rel="noreferrer">Set up transparent recall <ArrowUpRight size={15}/></a>
        </div>
        <RecallDemo/>
      </div>
    </section>

    <Inspector/>

    <section className="kj-ai" id="kj-ai" aria-labelledby="kj-ai-heading">
      <div className="kj-wrap kj-section">
        <div className="kj-heading">
          <div><span className="kj-eyebrow"><Bot size={13} aria-hidden="true"/> AI and MCP</span><h2 id="kj-ai-heading">Manage your archive in plain language.</h2></div>
          <p>Koonj has a built-in Model Context Protocol server. Connect an assistant with a personal access token and ask.</p>
        </div>
        <AiExplorer/>
        <div className="kj-ai-foot">
          <ul aria-label="Works with">{aiClients.map(client => <li key={client}><Bot size={14} aria-hidden="true"/>{client}</li>)}</ul>
          <div>
            <a className="kj-link" href={doc('/guides/ai-assistants')} target="_blank" rel="noreferrer">Connect your assistant <ArrowUpRight size={15}/></a>
            <a className="kj-link" href={doc('/developers/ai-agents')} target="_blank" rel="noreferrer">Build an agent <ArrowUpRight size={15}/></a>
          </div>
        </div>
      </div>
    </section>

    <section className="kj-wrap kj-section kj-security" id="kj-security" aria-labelledby="kj-security-heading">
      <div className="kj-security-intro">
        <span className="kj-eyebrow"><Lock size={13} aria-hidden="true"/> Security and control</span>
        <h2 id="kj-security-heading">Your files. Your infrastructure. <span>Your rules.</span></h2>
        <p>Koonj runs where you run it. Nothing is sent to Apps That Matter, and every request, whether from the console, the API or an AI assistant, goes through the same permission checks.</p>
        <ul className="kj-security-list">
          <li><KeyRound size={18} aria-hidden="true"/><span><strong>Sign in your way.</strong> Keycloak with local accounts, LDAP or Active Directory, OIDC, SAML, Google or GitHub.</span></li>
          <li><Lock size={18} aria-hidden="true"/><span><strong>Credentials encrypted.</strong> Workload identity or IAM role assumption first; stored keys use AES-256-GCM under AWS KMS or a local wrapping key.</span></li>
          <li><Users size={18} aria-hidden="true"/><span><strong>Projects are isolated.</strong> Every request is scoped to one project, and members are invited by email.</span></li>
          <li><ShieldCheck size={18} aria-hidden="true"/><span><strong>Tokens you control.</strong> Personal access tokens expire, and revocation closes open connections within about 20 seconds.</span></li>
        </ul>
      </div>
      <div className="kj-roles">
        <span className="kj-kicker">Built-in roles</span>
        {roles.map(role => <article key={role.code}>
          <div><h3>{role.role}</h3><code>{role.code}</code></div>
          <p>{role.text}</p>
        </article>)}
        <p className="kj-roles-note">Administrators can adjust Operator and Viewer permissions in the console.</p>
      </div>
    </section>

    <section className="kj-usecases" aria-labelledby="kj-fit-heading">
      <div className="kj-wrap kj-section">
        <div className="kj-heading">
          <div><span className="kj-eyebrow">Where Koonj fits</span><h2 id="kj-fit-heading">For teams whose files outlive the project.</h2></div>
          <p>Media studios, engineering and research teams, agencies, legal and IT. Anyone running out of room for work they can’t throw away.</p>
        </div>
        <div className="kj-usecase-grid">
          {useCases.map(({ icon: Icon, title, text }) => <article key={title}>
            <Icon className="kj-feature-icon" size={22} aria-hidden="true"/>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="kj-wrap kj-section kj-install" aria-labelledby="kj-install-heading">
      <div>
        <span className="kj-eyebrow"><Terminal size={13} aria-hidden="true"/> Get started</span>
        <h2 id="kj-install-heading">Three commands. <span>The whole stack.</span></h2>
        <p>The koonj CLI downloads a verified release, asks a few questions, generates every password and starts Koonj with Docker Compose. Docker is the only prerequisite.</p>
        <div className="kj-actions">
          <Button asChild size="lg"><a href={subscribeUrl}>Subscribe and download <ArrowRight aria-hidden="true"/></a></Button>
          <a className="kj-link" href={doc('/quickstart')} target="_blank" rel="noreferrer">Follow the quickstart <ArrowUpRight size={15}/></a>
        </div>
      </div>
      <div className="kj-install-code">
        <CodeBlock label="Copy the quick start commands" code={'koonj doctor     # check Docker and this machine\nkoonj install    # answer a few questions\nkoonj open       # open the console'}/>
        <p>Subscribe for free to get the CLI installer for macOS, Linux and Windows. <a href={subscribeUrl}>Get the installer</a></p>
      </div>
    </section>

    <section className="kj-docs" aria-labelledby="kj-docs-heading">
      <div className="kj-wrap kj-section">
        <div className="kj-heading">
          <div><span className="kj-eyebrow"><BookOpen size={13} aria-hidden="true"/> Documentation</span><h2 id="kj-docs-heading">Everything is documented.</h2></div>
          <p>Guides for users, administrators, operators and developers, from your first archive to production.</p>
        </div>
        <div className="kj-doc-grid">
          {docLinks.map(({ icon: Icon, title, text, href }) => <a key={title} href={href} target="_blank" rel="noreferrer">
            <Icon size={20} aria-hidden="true"/>
            <span><strong>{title} <ArrowUpRight size={14} aria-hidden="true"/></strong>{text}</span>
          </a>)}
        </div>
        <div className="kj-docs-cta"><Button asChild size="lg"><a href={docs} target="_blank" rel="noreferrer">Visit the documentation <ArrowUpRight aria-hidden="true"/></a></Button></div>
      </div>
    </section>

    <section className="kj-wrap kj-section kj-faq" id="kj-faq" aria-labelledby="kj-faq-heading">
      <div>
        <span className="kj-eyebrow">FAQ</span>
        <h2 id="kj-faq-heading">Questions, answered.</h2>
        <p>Can’t find what you need? <a href={doc('/faq')} target="_blank" rel="noreferrer">Read the full FAQ</a> or <a href={`mailto:${email}?subject=${encodeURIComponent('A question about Koonj')}`}>ask us</a>.</p>
      </div>
      <Accordion type="single" collapsible className="kj-faq-list">
        {faqs.map(item => <AccordionItem key={item.q} value={item.q}><AccordionTrigger>{item.q}</AccordionTrigger><AccordionContent>{item.a}</AccordionContent></AccordionItem>)}
      </Accordion>
    </section>

    <FinalCta onBook={onBook} page="overview"/>
  </>;
}

function FinalCta({ onBook, page }: { onBook: () => void; page: Page }) {
  return <section className="kj-wrap kj-final" aria-labelledby="kj-final-heading">
    <div>
      <AvailableNow/>
      <h2 id="kj-final-heading">Give your storage room to breathe.</h2>
      <p>Subscribe for free to get release notifications, product news and the installer, or book a call to talk through where your files live and how quickly you need them back.</p>
    </div>
    <div className="kj-final-actions">
      <Button asChild size="lg"><a href={subscribeUrl}>Subscribe for updates <Mail aria-hidden="true"/></a></Button>
      <Button asChild size="lg" variant="light"><a href={bookingUrl} aria-haspopup="dialog" onClick={event => { event.preventDefault(); onBook(); }}>Book a 30-minute call <CalendarDays aria-hidden="true"/></a></Button>
      {page === 'download'
        ? <a className="kj-link" href={docs} target="_blank" rel="noreferrer"><BookOpen size={16}/> Read the documentation <ArrowUpRight size={15}/></a>
        : <a className="kj-link" href={koonjDownloadUrl}><Download size={16}/> Download options</a>}
    </div>
  </section>;
}

/* ---------- Download page ---------- */

type Os = 'unix' | 'windows';

const services = [
  { name: 'Koonj console and API', where: 'http://localhost (or the host and port you choose)' },
  { name: 'Keycloak sign-in', where: 'http://localhost:8180/admin' },
  { name: 'Koonj server, transfer and notification workers', where: 'Internal' },
  { name: 'PostgreSQL and RabbitMQ', where: 'Internal · PostgreSQL bound to this machine only' },
  { name: 'OpenObserve (optional)', where: 'http://localhost:5080/web' },
];

const requirements = [
  { icon: Container, title: 'Docker', text: 'Docker Desktop on macOS and Windows; Docker Engine or Desktop on Linux. Docker 24+ and Compose 2.17+.' },
  { icon: Gauge, title: 'Memory', text: 'At least 4 GB for Docker. 6 GB or more is recommended.' },
  { icon: HardDrive, title: 'Disk', text: 'About 5 GB free for the images and databases, plus space for your data.' },
  { icon: Network, title: 'Free ports', text: '80 (console), 8180 (Keycloak) and 5432 (PostgreSQL, local only). 5080 if you enable OpenObserve.' },
];

const releaseAssets = [
  { name: 'koonj-<version>-koonj-deployment.zip', text: 'The Docker Compose deployment for cloud hosts and production, with Dockerfiles, JARs and compiled UI assets.' },
  { name: 'koonj-cli-<version>.tar.gz', text: 'The CLI bundle. Runs the published images, so it has no JARs or Dockerfiles.' },
  { name: 'manifest.json', text: 'Release metadata the CLI reads: bundle URL and checksum, minimum Docker and Compose versions, and image digests.' },
  { name: 'SHA256SUMS.txt', text: 'Checksums for every asset, so you can verify what you downloaded.' },
];

type Subscriber = { email: string; at: string };

function readSubscriber(): Subscriber | null {
  try {
    const value = JSON.parse(window.localStorage.getItem(subscribedKey) ?? 'null');
    return value && typeof value.email === 'string' ? value : null;
  } catch {
    return null;
  }
}

const useCaseOptions = ['Evaluating Koonj', 'Personal or home lab', 'Team or business', 'Other'];

function SubscribeForm({ onSubscribed }: { onSubscribed: (subscriber: Subscriber) => void }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle');
  const [error, setError] = useState('');

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus('sending');
    setError('');
    try {
      const response = await fetch(formspreeUrl, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!response.ok) {
        const body = await response.json().catch(() => null) as { errors?: { message: string }[] } | null;
        throw new Error(body?.errors?.map(item => item.message).join(' ') || 'The subscription could not be saved.');
      }
      const subscriber = { email: String(data.get('email')), at: new Date().toISOString() };
      try { window.localStorage.setItem(subscribedKey, JSON.stringify(subscriber)); } catch { /* storage unavailable: unlock for this visit only */ }
      onSubscribed(subscriber);
    } catch (caught) {
      setStatus('error');
      setError(caught instanceof Error && caught.message !== 'Failed to fetch' ? caught.message : 'We couldn’t reach the subscription service. Check your connection and try again.');
    }
  };

  return <div className="kj-dl-card kj-subscribe">
    <span className="kj-eyebrow"><Bell size={13} aria-hidden="true"/> Free · Koonj updates only</span>
    <h2 className="kj-subscribe-title">Subscribe to download Koonj.</h2>
    <p className="kj-subscribe-intro">Enter your email to unlock the installer. You’ll also get Koonj release notifications, the occasional newsletter and product updates. It’s free, and you can unsubscribe at any time.</p>
    <form onSubmit={submit} className="kj-form">
      <input type="hidden" name="product" value="Koonj"/>
      <input type="hidden" name="list" value="Koonj subscribers"/>
      <input type="hidden" name="source" value="koonj download page"/>
      <input type="hidden" name="_subject" value="New Koonj subscriber"/>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="kj-honeypot" aria-hidden="true"/>
      <label className="kj-field kj-field-wide">
        <span>Email <b aria-hidden="true">*</b></span>
        <input type="email" name="email" required autoComplete="email" placeholder="you@company.com"/>
      </label>
      <label className="kj-field">
        <span>Name <small>(optional)</small></span>
        <input type="text" name="name" autoComplete="name"/>
      </label>
      <label className="kj-field">
        <span>Organisation <small>(optional)</small></span>
        <input type="text" name="organisation" autoComplete="organization"/>
      </label>
      <div className="kj-field kj-field-wide">
        <span id="kj-use-case-label">How will you use Koonj? <small>(optional)</small></span>
        <Select name="use_case">
          <SelectTrigger aria-labelledby="kj-use-case-label"><SelectValue placeholder="Choose one"/></SelectTrigger>
          <SelectContent>{useCaseOptions.map(item => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <label className="kj-consent kj-field-wide">
        <input type="checkbox" name="consent" value="Yes: Koonj updates, newsletters and release notifications" required/>
        <span>Email me Koonj release notifications, newsletters and product updates. I can unsubscribe at any time.</span>
      </label>
      <Button type="submit" size="lg" className="kj-field-wide" disabled={status === 'sending'}>
        {status === 'sending' ? <>Subscribing… <LoaderCircle size={17} className="kj-spin" aria-hidden="true"/></> : <>Subscribe and unlock download <Download aria-hidden="true"/></>}
      </Button>
      <p className="kj-form-error kj-field-wide" role="alert">{status === 'error' ? error : ''}</p>
    </form>
    <p className="kj-form-note"><Lock size={13} aria-hidden="true"/><span>This list is for Koonj only. We won’t add you to updates about other Apps That Matter products or share your details. Read the <a href={privacyUrl} target="_blank" rel="noopener" aria-label="Privacy notice (opens in a new tab)">privacy notice</a>.</span></p>
  </div>;
}

function DownloadPage() {
  const [os, setOs] = useState<Os>('unix');
  const [subscriber, setSubscriber] = useState<Subscriber | null>(null);
  const [justSubscribed, setJustSubscribed] = useState(false);
  const installCard = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.location.hash === '#kj-windows' || /Win/i.test(navigator.userAgent)) setOs('windows');
    setSubscriber(readSubscriber());
  }, []);
  useEffect(() => {
    if (justSubscribed) installCard.current?.focus();
  }, [justSubscribed]);
  const isWindows = os === 'windows';
  const script = isWindows ? 'install.ps1' : 'install.sh';
  const installCommand = isWindows
    ? `irm ${latestAsset('install.ps1')} | iex`
    : `curl -fsSL ${latestAsset('install.sh')} | sh`;

  return <>
    <section className="kj-wrap kj-dl-hero" aria-labelledby="kj-dl-heading">
      <div className="kj-dl-intro">
        <div className="kj-hero-tags"><AvailableNow/><span className="kj-badge"><PackageCheck size={13} aria-hidden="true"/> Verified releases</span></div>
        <h1 id="kj-dl-heading">Download <em>Koonj.</em></h1>
        <p>Install the complete Koonj stack on a laptop or a single server with the koonj CLI. It downloads a verified release, generates every password and starts each service with Docker Compose. You don’t edit a single configuration file.</p>
      </div>

      <div id="kj-subscribe" className="kj-dl-gate">
      {!subscriber ? <SubscribeForm onSubscribed={value => { setSubscriber(value); setJustSubscribed(true); }}/> :
      <div className="kj-dl-card" id="kj-windows" ref={installCard} tabIndex={-1} aria-label="Install Koonj">
        <p className="kj-subscribed" role="status"><MailCheck size={16} aria-hidden="true"/><span>{justSubscribed ? <>Thanks for subscribing! We’ll email Koonj updates to <strong>{subscriber.email}</strong>.</> : <>Subscribed as <strong>{subscriber.email}</strong>.</>}</span></p>
        <Tabs className="kj-os-tabs" value={os} onValueChange={value => setOs(value as Os)}>
          <TabsList aria-label="Your operating system">
            <TabsTrigger value="unix"><Laptop aria-hidden="true"/> macOS & Linux</TabsTrigger>
            <TabsTrigger value="windows"><Monitor aria-hidden="true"/> Windows</TabsTrigger>
          </TabsList>
        </Tabs>
        <ol className="kj-dl-steps">
          <li>
            <span className="kj-dl-num" aria-hidden="true">1</span>
            <div>
              <h2>Install the CLI</h2>
              <p>{isWindows ? 'In PowerShell, run:' : 'In a terminal, run:'}</p>
              <CodeBlock key={os} label={`Copy the ${isWindows ? 'Windows' : 'macOS and Linux'} install command`} prompt={isWindows ? 'PS>' : '$'} code={installCommand}/>
              <p className="kj-small">{isWindows
                ? <>Installs <code>koonj.exe</code> to <code>%LOCALAPPDATA%\Programs\koonj</code> and adds it to your PATH. Use Docker Desktop with the WSL 2 backend and Linux containers.</>
                : <>Installs the standalone binary to <code>~/.local/bin/koonj</code> for x64 or arm64. No Node.js needed.</>} The script checks the binary against the release’s <code>SHA256SUMS.txt</code> before installing it.</p>
            </div>
          </li>
          <li>
            <span className="kj-dl-num" aria-hidden="true">2</span>
            <div>
              <h2>Check, install and open</h2>
              <CodeBlock label="Copy the quick start commands" prompt={isWindows ? 'PS>' : '$'} code={'koonj doctor     # check Docker and this machine\nkoonj install    # answer a few questions\nkoonj open       # open the console'}/>
              <p className="kj-small">New passwords for the admin, operator and viewer accounts are shown once and saved to <code>~/.koonj/initial-credentials.txt</code>.</p>
            </div>
          </li>
        </ol>
        <div className="kj-dl-buttons">
          <Button asChild size="lg"><a href={latestAsset(script)}>Download {script} <Download aria-hidden="true"/></a></Button>
          <a className="kj-link" href={releases}><Github size={16}/> All releases on GitHub <ArrowUpRight size={15}/></a>
        </div>
      </div>}
      </div>
    </section>

    <section className="kj-features" aria-labelledby="kj-req-heading">
      <div className="kj-wrap kj-section">
        <div className="kj-heading">
          <div><span className="kj-eyebrow"><ListChecks size={13} aria-hidden="true"/> Requirements</span><h2 id="kj-req-heading">What you need.</h2></div>
          <p>Run <code>koonj doctor</code> and it checks all of this for you before you install.</p>
        </div>
        <div className="kj-req-grid">
          {requirements.map(({ icon: Icon, title, text }) => <article key={title}>
            <Icon className="kj-feature-icon" size={22} aria-hidden="true"/>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>)}
        </div>
        <p className="kj-platforms"><Server size={16} aria-hidden="true"/> macOS and Linux on x64 or arm64, and Windows. Images are published for linux/amd64 and linux/arm64, so Koonj runs natively on Apple Silicon.</p>
      </div>
    </section>

    {subscriber && <section className="kj-wrap kj-section" aria-labelledby="kj-other-heading">
      <div className="kj-heading">
        <div><span className="kj-eyebrow">More ways to install</span><h2 id="kj-other-heading">Pick the method that fits.</h2></div>
        <p>Every method runs the same container images. They differ in who manages the configuration.</p>
      </div>
      <div className="kj-methods">
        <article>
          <Terminal className="kj-feature-icon" size={22} aria-hidden="true"/>
          <h3>npm package</h3>
          <p>For Node.js 22 or later, and for Alpine and other musl-based Linux distributions.</p>
          <CodeBlock label="Copy the npm install command" code={'npm install -g @appsthatmatter/koonj'}/>
          <p className="kj-small">Or run it once without installing: <code>npx @appsthatmatter/koonj install</code></p>
        </article>
        <article>
          <Download className="kj-feature-icon" size={22} aria-hidden="true"/>
          <h3>Standalone binary</h3>
          <p>Download the binary for your platform and <code>SHA256SUMS.txt</code> from GitHub Releases.</p>
          <p className="kj-small">On macOS, a binary downloaded with a browser is quarantined. Run <code>xattr -d com.apple.quarantine koonj</code> first.</p>
          <a className="kj-link" href={releases}>Browse releases <ArrowUpRight size={15}/></a>
        </article>
        <article>
          <Server className="kj-feature-icon" size={22} aria-hidden="true"/>
          <h3>Docker Compose deployment</h3>
          <p>For cloud hosts and production: run the release’s Compose stack yourself, with your own TLS proxy, public hostnames and workload identity.</p>
          <a className="kj-link" href={doc('/installation/docker')} target="_blank" rel="noreferrer">Deployment guide <ArrowUpRight size={15}/></a>
        </article>
        <article>
          <HardDrive className="kj-feature-icon" size={22} aria-hidden="true"/>
          <h3>Transparent recall gateway</h3>
          <p>Add the FUSE and SMB gateways on a Linux host, or run <code>koonj mount</code> on macOS (macFUSE) or Windows (WinFsp) with Java 21+.</p>
          <a className="kj-link" href={doc('/installation/recall-gateway')} target="_blank" rel="noreferrer">Set up recall <ArrowUpRight size={15}/></a>
        </article>
      </div>
      <a className="kj-link kj-compare" href={doc('/installation/overview')} target="_blank" rel="noreferrer">Compare installation methods <ArrowUpRight size={15}/></a>
    </section>}

    <section className="kj-dark" aria-labelledby="kj-running-heading">
      <div className="kj-wrap kj-section kj-running">
        <div>
          <span className="kj-eyebrow"><Activity size={13} aria-hidden="true"/> After install</span>
          <h2 id="kj-running-heading">What’s running when it finishes.</h2>
          <p>The CLI waits until every service is healthy. Manage it all with <code>koonj start</code>, <code>stop</code>, <code>status</code>, <code>logs</code>, <code>upgrade</code>, <code>backup</code> and <code>restore</code>.</p>
          <a className="kj-link kj-light-link" href={doc('/cli/commands')} target="_blank" rel="noreferrer">CLI command reference <ArrowUpRight size={15}/></a>
        </div>
        <table className="kj-table">
          <thead><tr><th scope="col">Service</th><th scope="col">Where</th></tr></thead>
          <tbody>{services.map(service => <tr key={service.name}><th scope="row">{service.name}</th><td>{service.where}</td></tr>)}</tbody>
        </table>
      </div>
    </section>

    <section className="kj-wrap kj-section kj-assets" aria-labelledby="kj-assets-heading">
      <div>
        <span className="kj-eyebrow"><PackageCheck size={13} aria-hidden="true"/> Release assets</span>
        <h2 id="kj-assets-heading">Every release is verifiable.</h2>
        <p>The CLI checks each download against its SHA-256 automatically. For a manual download, verify it yourself:</p>
        <CodeBlock label="Copy the checksum command" code={'sha256sum -c SHA256SUMS.txt'}/>
        <p className="kj-small">Upgrades take a backup first and offer to roll back if the new release doesn’t start.</p>
      </div>
      <ul className="kj-asset-list">
        {releaseAssets.map(asset => <li key={asset.name}><code>{asset.name}</code><span>{asset.text}</span></li>)}
      </ul>
    </section>

    <section className="kj-docs" aria-labelledby="kj-next-heading">
      <div className="kj-wrap kj-section">
        <div className="kj-heading">
          <div><span className="kj-eyebrow"><BookOpen size={13} aria-hidden="true"/> Next steps</span><h2 id="kj-next-heading">Installed? Here’s where to go next.</h2></div>
        </div>
        <div className="kj-doc-grid">
          <a href={doc('/quickstart')} target="_blank" rel="noreferrer"><Sparkles size={20} aria-hidden="true"/><span><strong>Archive your first file <ArrowUpRight size={14} aria-hidden="true"/></strong>Scan a folder, archive to S3 and verify the recall.</span></a>
          <a href={doc('/guides/connect-storage')} target="_blank" rel="noreferrer"><Cloud size={20} aria-hidden="true"/><span><strong>Connect storage <ArrowUpRight size={14} aria-hidden="true"/></strong>Add NAS, SMB and S3-compatible locations.</span></a>
          <a href={doc('/guides/ai-assistants')} target="_blank" rel="noreferrer"><Bot size={20} aria-hidden="true"/><span><strong>Connect an AI assistant <ArrowUpRight size={14} aria-hidden="true"/></strong>Use Koonj from Claude Desktop, Cursor or Windsurf.</span></a>
          <a href={doc('/cli/troubleshooting')} target="_blank" rel="noreferrer"><LifeBuoy size={20} aria-hidden="true"/><span><strong>Troubleshooting <ArrowUpRight size={14} aria-hidden="true"/></strong>Fix Docker, port and install problems.</span></a>
          <a href={doc('/operations/security-checklist')} target="_blank" rel="noreferrer"><ShieldCheck size={20} aria-hidden="true"/><span><strong>Security checklist <ArrowUpRight size={14} aria-hidden="true"/></strong>Harden your deployment.</span></a>
          <a href={`${cliRepo}/issues`}><Github size={20} aria-hidden="true"/><span><strong>Report a CLI issue <ArrowUpRight size={14} aria-hidden="true"/></strong>Bugs and feature requests on GitHub.</span></a>
        </div>
      </div>
    </section>
  </>;
}

export default function Koonj({ page }: { page: Page }) {
  const [bookingOpen, setBookingOpen] = useState(false);

  return <div className="kj-page">
    <a className="kj-skip" href="#kj-content" onClick={event => {
      event.preventDefault();
      document.getElementById('kj-content')?.focus();
    }}>Skip to content</a>
    <KoonjHeader page={page}/>
    <main id="kj-content" tabIndex={-1}>
      {page === 'download' ? <>
        <DownloadPage/>
        <FinalCta onBook={() => setBookingOpen(true)} page="download"/>
      </> : <Overview onBook={() => setBookingOpen(true)}/>}
    </main>
    <SiteFooter homePath={import.meta.env.BASE_URL}/>
    {bookingOpen && <BookingDialog onClose={() => setBookingOpen(false)}/>}
  </div>;
}
