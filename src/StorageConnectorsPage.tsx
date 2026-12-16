import CoffeeLink, { coffeeUrl } from './components/CoffeeLink';
import ProductNav, { productNavLink, productNavMobileLink } from './components/ProductNav';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/accordion';
import { useState } from 'react';
import {
  ArrowRight, ArrowUpRight, BookOpen, Boxes, CalendarDays, Check, ChevronDown, Coffee, Cpu, FileCheck2, FlaskConical, Github,
  History, KeyRound, Layers, LibraryBig, Lock, PackageCheck, Plug, ShieldCheck, Snowflake,
} from 'lucide-react';
import { SiteFooter } from './components/SiteChrome';
import BookingDialog, { bookingUrl } from './components/BookingDialog';
import { koonjUrl, releasesUrl, storageConnectorsUrl } from './products';
import { cn } from './lib/utils';

const repo = 'https://github.com/atmenterprise/storage-connectors';
const catalog = 'https://storage-connectors.appsthatmatter.uk/';
const guides = `${repo}/tree/main/docs/connectors`;
const koonjGuide = 'https://koonj-docs.appsthatmatter.uk/guides/storage-connectors';
const email = 'atmenterprise23@gmail.com';
const version = '0.1.1';

const shell = 'mx-auto w-full max-w-[1120px] px-5 md:px-6';
const eyebrow = 'm-0 text-xs font-semibold tracking-[.12em] text-faint';
const displayH2 = 'm-0 font-display text-[36px] font-semibold leading-[1.08] tracking-[-.03em] md:text-[52px]';
const link = 'inline-flex items-center gap-1 text-[17px] text-action underline-offset-4 hover:underline';

const navLinks = [
  ['sc-connectors', 'Connectors'],
  ['sc-ways', 'How to use them'],
  ['sc-java', 'For developers'],
  ['sc-trust', 'Trust'],
  ['sc-faq', 'FAQ'],
] as const;
const primaryNavCount = 4;

type Role = 'Source' | 'Target' | 'Source and target';

const connectors: { id: string; name: string; storage: string; presets: string[]; role: Role; note: string }[] = [
  { id: 'local', name: 'Local', storage: 'Local directories, NAS and NFS mounts', presets: ['local', 'nas', 'nfs'], role: 'Source', note: 'Symbolic-link stubs and capacity' },
  { id: 'smb', name: 'SMB', storage: 'SMB shares mounted on the host, or UNC paths on Windows', presets: ['smb'], role: 'Source', note: 'Behaves like local' },
  { id: 's3', name: 'Amazon S3', storage: 'Amazon S3 and S3-compatible stores', presets: ['aws', 'minio', 'rustfs', 'scality', 'custom'], role: 'Target', note: 'Cold tiers with Glacier restore' },
  { id: 'gcs', name: 'Google Cloud Storage', storage: 'Google Cloud Storage buckets', presets: ['gcs'], role: 'Target', note: 'Resumable, CRC32C-checked uploads' },
  { id: 'azure-blob', name: 'Azure Blob Storage', storage: 'Azure Blob Storage and ADLS Gen2', presets: ['blob', 'adls-gen2'], role: 'Target', note: 'Parallel block uploads, Archive-tier rehydration' },
  { id: 'sharepoint', name: 'SharePoint', storage: 'SharePoint Online and OneDrive for Business', presets: ['sharepoint', 'onedrive'], role: 'Source and target', note: 'Microsoft Graph, QuickXorHash-checked uploads' },
  { id: 'google-drive', name: 'Google Drive', storage: 'Google Drive folders and shared drives', presets: ['my-drive', 'shared-drive'], role: 'Source and target', note: 'Resumable, MD5-checked uploads' },
  { id: 'databricks', name: 'Databricks', storage: 'Unity Catalog volumes and DBFS', presets: ['volume', 'dbfs'], role: 'Source and target', note: 'Token or OAuth service principal' },
  { id: 'hdfs', name: 'HDFS', storage: 'HDFS through WebHDFS, HttpFS or Knox', presets: ['webhdfs', 'httpfs', 'knox'], role: 'Source and target', note: 'Kerberos (SPNEGO)' },
];

const stats = [
  { value: '9', label: 'connectors, from local disks to SharePoint and HDFS' },
  { value: '1', label: 'small SPI, with no Spring, JPA or host dependencies' },
  { value: '100%', label: 'of connectors pass the same conformance kit' },
];

const trust = [
  { icon: FileCheck2, title: 'Signed bundles', text: 'Every bundle is signed with Ed25519. Hosts check the signature against a release key they trust before loading anything.' },
  { icon: LibraryBig, title: 'A signed catalog', text: 'The catalog index is signed too, and pins each bundle’s SHA-256. A compromised download location can’t swap a bundle.' },
  { icon: Boxes, title: 'One class loader each', text: 'Each connector loads in its own class loader, sharing only the JDK and the API with the host. Dependencies never clash.' },
  { icon: KeyRound, title: 'Secrets stay with the host', text: 'Connectors receive resolved credentials and read them each time they need them, so hosts can rotate them. Secret fields are write-only.' },
  { icon: FlaskConical, title: 'One conformance kit', text: 'Paths, writes, errors and access checks behave the same whichever storage is behind them, because every connector passes the same tests.' },
  { icon: PackageCheck, title: 'Reproducible builds', text: 'Bundle entries are sorted and timestamps fixed. Verification rejects path traversal, duplicates, oversize content and hash mismatches.' },
];

const mavenCode = `<repositories>
    <repository>
        <id>github-storage-connectors</id>
        <url>https://maven.pkg.github.com/atmenterprise/storage-connectors</url>
    </repository>
</repositories>

<dependency>
    <groupId>uk.appsthatmatter</groupId>
    <artifactId>storage-connector-s3</artifactId>
    <version>${version}</version>
</dependency>`;

const javaCode = `var config = new ConnectionConfig("archive-1", "minio", "my-bucket",
        "https://minio.example.com", Map.of("prefix", "team-a"), AccessRole.READ_WRITE);
var credentials = CredentialMaterial.secrets("access-keys",
        Map.of("accessKeyId", accessKey, "secretAccessKey", secretKey));

try (Connector s3 = Connectors.open("s3", config, credentials,
        ConnectorContext.standalone("s3"))) {
    s3.write("reports/q3.pdf", input, length, StorageTier.COOL);
    s3.visitFiles("reports", file -> System.out.println(file.path() + " " + file.tier()));
}`;

const verifyCode = `VERSION=${version}
BASE=https://github.com/atmenterprise/storage-connectors/releases/download/v$VERSION
curl -fLO $BASE/s3-$VERSION.connector.zip
curl -fLO $BASE/release-keys.pub
curl -fLO $BASE/storage-connector-bundle-$VERSION-tool.jar
java -jar storage-connector-bundle-$VERSION-tool.jar verify \\
    --trusted-keys release-keys.pub s3-$VERSION.connector.zip`;

const faqs = [
  { q: 'Do I need Koonj to use them?', a: 'No. Each connector is an ordinary Java library, behind one small SPI. Koonj is the first host that installs them at runtime, but any Java 21 application can use them as Maven dependencies or load the signed bundles itself.' },
  { q: 'Which Koonj version supports installable connectors?', a: 'A Koonj release later than 0.1.1. In it, administrators install connectors under Administration → Connectors, and each project enables the ones it needs.' },
  { q: 'Where do I get the Maven artifacts?', a: 'From GitHub Packages. It asks for a token with the read:packages scope, even for public packages. The signed bundles themselves download from GitHub releases with no sign-in.' },
  { q: 'What is an archive source and target?', a: 'Files are archived from a source to a target, and recalled the other way. Local and SMB storage are sources, object stores are targets, and SharePoint, Google Drive, Databricks and HDFS can be both.' },
  { q: 'Can I write my own connector?', a: 'Yes. Implement ConnectorProvider and Connector against storage-connector-api, extend the conformance test, and build a bundle with the Maven plugin. Contributions are welcome.' },
  { q: 'What licence are they under?', a: 'The GNU General Public License version 2. Check what it means for your application before you depend on them.' },
];

function CodeBlock({ code, title }: { code: string; title: string }) {
  const [copied, setCopied] = useState(false);
  return <div className="relative overflow-hidden rounded-[18px] bg-[#1d1d1f] text-left text-[#f5f5f7] shadow-shot">
    <div className="flex items-center justify-between bg-[#2c2c2e] px-4 py-2.5 font-mono text-[11px] text-[#8e8e93]">
      <span className="flex gap-1.5" aria-hidden="true"><i className="size-2.5 rounded-full bg-[#ff5f57]" /><i className="size-2.5 rounded-full bg-[#febc2e]" /><i className="size-2.5 rounded-full bg-[#28c840]" /></span>
      <span>{title}</span>
      <button type="button" className="rounded-md border-0 bg-white/10 px-2 py-1 text-[11px] text-white/80 hover:bg-white/20" aria-label={`Copy ${title}`} onClick={() => {
        void navigator.clipboard?.writeText(code).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 2000); }, () => setCopied(false));
      }}><span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span></button>
    </div>
    <pre className="m-0 overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.75]"><code>{code}</code></pre>
  </div>;
}

function AvailableNow() {
  return <Badge tone="positive"><span className="size-1.5 rounded-full bg-[#30d158]" aria-hidden="true" />Available now</Badge>;
}

function Brand() {
  return <>
    <img src={`${storageConnectorsUrl}storage-connectors-mark.svg`} alt="" width="32" height="32" className="size-8 rounded-[9px]" />
    <span className="flex flex-col leading-none">
      <span className="font-display text-[17px] font-semibold tracking-[-.02em]">Storage connectors</span>
      <span className="mt-1 text-[9px] font-semibold tracking-[.14em] text-faint">BY APPS THAT MATTER</span>
    </span>
  </>;
}

function Header() {
  const href = (id: string) => `${storageConnectorsUrl}#${id}`;
  const external = <span aria-hidden="true" className="ml-auto text-faint">↗</span>;
  return <ProductNav
    brand={<Brand />}
    brandHref={storageConnectorsUrl}
    brandLabel="Storage connectors by Apps That Matter, product overview"
    label="Storage connectors"
    mobileLabel="Storage connectors mobile"
    links={<>
      {navLinks.slice(0, primaryNavCount).map(([id, label]) => <a key={id} className={productNavLink} href={href(id)}>{label}</a>)}
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger className={`${productNavLink} group inline-flex items-center gap-1 border-0 bg-transparent outline-none data-[state=open]:text-ink`}>
          More <ChevronDown size={13} aria-hidden="true" className="transition-transform duration-200 group-data-[state=open]:rotate-180" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-[14rem]">
          <DropdownMenuLabel>On this page</DropdownMenuLabel>
          {navLinks.slice(primaryNavCount).map(([id, label]) => <DropdownMenuItem key={id} asChild><a href={href(id)}>{label}</a></DropdownMenuItem>)}
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild><a href={`${releasesUrl}?product=storage-connectors`}><History size={16} className="text-faint" aria-hidden="true" /> Release notes</a></DropdownMenuItem>
          <DropdownMenuItem asChild><a href={guides} target="_blank" rel="noreferrer"><BookOpen size={16} className="text-faint" aria-hidden="true" /> Connector guides {external}</a></DropdownMenuItem>
          <DropdownMenuItem asChild><a href={repo} target="_blank" rel="noreferrer"><Github size={16} className="text-faint" aria-hidden="true" /> GitHub {external}</a></DropdownMenuItem>
          <DropdownMenuItem asChild><a href={coffeeUrl} target="_blank" rel="noreferrer"><Coffee size={16} className="text-faint" aria-hidden="true" /> Buy us a coffee {external}</a></DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>}
    actions={<Button asChild size="sm"><a href={catalog} target="_blank" rel="noreferrer">Browse the catalog <ArrowUpRight aria-hidden="true" /></a></Button>}
    mobileLinks={close => <>
      {navLinks.map(([id, label]) => <a key={id} className={productNavMobileLink} href={href(id)} onClick={close}>{label}</a>)}
      <a className={productNavMobileLink} href={catalog} target="_blank" rel="noreferrer" onClick={close}><LibraryBig aria-hidden="true" /> Connector catalog ↗</a>
      <a className={productNavMobileLink} href={`${releasesUrl}?product=storage-connectors`} onClick={close}>Release notes</a>
      <a className={productNavMobileLink} href={guides} target="_blank" rel="noreferrer" onClick={close}><BookOpen aria-hidden="true" /> Connector guides ↗</a>
      <a className={productNavMobileLink} href={repo} target="_blank" rel="noreferrer" onClick={close}><Github aria-hidden="true" /> GitHub ↗</a>
      <CoffeeLink className={productNavMobileLink} onClick={close} />
    </>}
  />;
}

function SectionHeading({ id, label, icon: Icon, title, muted, intro, dark = false }: { id: string; label: string; icon: typeof Plug; title: string; muted: string; intro: string; dark?: boolean }) {
  return <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
    <p className={cn('m-0 inline-flex items-center gap-1.5 text-[15px] font-semibold tracking-[-.01em]', dark ? 'text-brand' : 'text-brand-ink')}><Icon size={14} aria-hidden="true" /> {label}</p>
    <h2 id={id} className={cn(displayH2, 'mt-4')}>{title}<br /><span className={dark ? 'text-white/45' : 'text-faint'}>{muted}</span></h2>
    <p className={cn('mx-auto mb-0 mt-5 max-w-2xl text-lg leading-relaxed md:text-xl', dark ? 'text-white/60' : 'text-muted')}>{intro}</p>
  </div>;
}

const roleTone: Record<Role, string> = {
  Source: 'bg-[#edf2e4] text-[#4f6a26]',
  Target: 'bg-[#e6eef4] text-[#2f5874]',
  'Source and target': 'bg-[#fff6cc] text-brand-ink',
};

function Overview({ onBook }: { onBook: () => void }) {
  return <>
    <section className="overflow-hidden pb-10 pt-16 md:pt-24" aria-labelledby="sc-headline">
      <div className={cn(shell, 'text-center')}>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <AvailableNow />
          <Badge tone="neutral"><Plug size={13} aria-hidden="true" /> Open source · Java 21 · v{version}</Badge>
        </div>
        <h1 className="mx-auto mb-0 mt-6 max-w-4xl font-display text-[44px] font-semibold leading-[1.04] tracking-[-.04em] sm:text-[60px] md:text-[80px]">
          One storage API.<br /><span className="text-faint">Every place your files live.</span>
        </h1>
        <p className="mx-auto mb-0 mt-7 max-w-2xl text-lg leading-relaxed text-muted md:text-[21px]">
          Storage connectors are installable, reusable Java connectors for disks, network shares, object stores, SharePoint, Google Drive, Databricks and HDFS. Each one lists files and moves bytes behind the same small SPI, and ships as a signed bundle that a host like Koonj installs at runtime.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <Button asChild size="lg"><a href={catalog} target="_blank" rel="noreferrer">Browse the catalog <ArrowUpRight aria-hidden="true" /></a></Button>
          <a className={link} href="#sc-java">Use them in Java <ArrowRight size={17} aria-hidden="true" /></a>
          <a className={link} href={repo} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <ul className="m-0 mt-7 flex list-none flex-wrap justify-center gap-x-6 gap-y-2.5 p-0 text-[13px] text-muted">
          {['Signed and verified before loading', 'No Spring, JPA or host dependencies', 'One conformance kit for every connector'].map(item =>
            <li key={item} className="flex items-center gap-1.5"><Check size={14} className="text-[#1b7a2f]" aria-hidden="true" />{item}</li>)}
        </ul>
        <a className="group mx-auto mt-14 block max-w-[980px]" href={catalog} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
          <div className="overflow-hidden rounded-t-[18px] bg-surface p-2 pb-0 shadow-shot transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
            <div className="flex gap-1.5 px-2 pb-2 pt-1"><i className="size-2.5 rounded-full bg-[#ff5f57]" /><i className="size-2.5 rounded-full bg-[#febc2e]" /><i className="size-2.5 rounded-full bg-[#28c840]" /></div>
            <img className="block h-auto w-full rounded-t-[10px]" src={`${storageConnectorsUrl}images/catalog.png`} width="1920" height="1320" alt="" />
          </div>
        </a>
      </div>
    </section>

    <section className={cn(shell, 'grid gap-4 py-10 md:grid-cols-3')} aria-label="Storage connectors in numbers">
      {stats.map(stat => <div key={stat.label} className="rounded-[24px] bg-surface p-7 text-center">
        <strong className="block font-display text-[48px] font-semibold leading-none tracking-[-.04em]">{stat.value}</strong>
        <span className="mt-3 block text-[15px] leading-snug text-muted">{stat.label}</span>
      </div>)}
    </section>

    <section id="sc-connectors" className="scroll-mt-16 py-20 md:py-28" aria-labelledby="sc-connectors-heading">
      <div className={shell}>
        <SectionHeading id="sc-connectors-heading" label="Connectors" icon={Plug} title="Nine connectors today." muted="One way to use them all." intro="Each connector has presets for common setups, a role in archiving, and a guide to its options, credentials, permissions and limits." />
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {connectors.map(item => <li key={item.id}>
            <a className="flex h-full flex-col rounded-[24px] bg-surface p-6 transition-shadow duration-300 hover:shadow-tile" href={`${guides}/${item.id}.md`} target="_blank" rel="noreferrer">
              <div className="flex items-start justify-between gap-3">
                <span>
                  <span className="block font-display text-[21px] font-semibold tracking-[-.02em] text-ink">{item.name}</span>
                  <code className="mt-0.5 block font-mono text-[13px] text-faint">{item.id}</code>
                </span>
                <span className={cn('shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold', roleTone[item.role])}>{item.role}</span>
              </div>
              <p className="m-0 mt-4 flex-1 text-[15px] leading-relaxed text-muted">{item.storage}. {item.note}.</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {item.presets.map(preset => <code key={preset} className="rounded-md bg-white px-2 py-0.5 font-mono text-[12px] text-ink/75">{preset}</code>)}
              </div>
            </a>
          </li>)}
        </ul>
        <p className="m-0 mt-8 text-center text-[15px] text-muted">Files are archived from a <strong className="text-ink">source</strong> to a <strong className="text-ink">target</strong>, and recalled the other way. Pick a connector to read its guide.</p>
      </div>
    </section>

    <section id="sc-ways" className="scroll-mt-16 bg-surface py-20 md:py-28" aria-labelledby="sc-ways-heading">
      <div className={shell}>
        <SectionHeading id="sc-ways-heading" label="Two ways to use them" icon={Layers} title="Install them in Koonj." muted="Or build them into your app." intro="The same connectors, the same behaviour, wherever they run." />
        <div className="grid gap-5 md:grid-cols-2">
          <article className="flex flex-col rounded-[28px] bg-white p-8 md:p-10">
            <img src={`${koonjUrl}koonj-mark.svg`} alt="" width="48" height="48" className="size-12 rounded-xl" />
            <h3 className="m-0 mt-6 font-display text-[28px] font-semibold tracking-[-.025em]">In Koonj</h3>
            <p className="m-0 mt-3 flex-1 text-[17px] leading-relaxed text-muted">Koonj installs connectors from the signed catalog, so you add only the storage you use. Administrators install them under <strong className="text-ink">Administration → Connectors</strong>, and each project enables the ones it needs. Needs a Koonj release later than 0.1.1.</p>
            <ul className="m-0 mt-6 grid list-none gap-2.5 p-0 text-[15px] text-ink/85">
              {['Add, upgrade or remove a connector without reinstalling Koonj', 'Archive to Google Cloud, Azure, SharePoint, Google Drive and more', 'Only bundles signed by a key you trust are installed'].map(item =>
                <li key={item} className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-koonj" aria-hidden="true" />{item}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <a className={link} href={koonjGuide} target="_blank" rel="noreferrer">Install connectors in Koonj <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a className={link} href={koonjUrl}>About Koonj <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
          </article>
          <article className="flex flex-col rounded-[28px] bg-white p-8 md:p-10">
            <span className="grid size-12 place-items-center rounded-xl bg-[#fff6cc] text-brand-ink"><Cpu size={24} strokeWidth={1.6} aria-hidden="true" /></span>
            <h3 className="m-0 mt-6 font-display text-[28px] font-semibold tracking-[-.025em]">In your Java application</h3>
            <p className="m-0 mt-3 flex-1 text-[17px] leading-relaxed text-muted">Add a connector as an ordinary Maven dependency, or load a signed bundle at runtime in its own class loader. Open it by id, then list, read and write files the same way on every storage.</p>
            <ul className="m-0 mt-6 grid list-none gap-2.5 p-0 text-[15px] text-ink/85">
              {['Pure Java 21 API, with no framework dependencies', 'Errors with a reason, and messages safe to show to users', 'Storage tiers mapped to each provider’s own classes'].map(item =>
                <li key={item} className="flex gap-2.5"><Check size={16} className="mt-0.5 shrink-0 text-brand-ink" aria-hidden="true" />{item}</li>)}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <a className={link} href="#sc-java">See the code <ArrowRight size={15} aria-hidden="true" /></a>
              <a className={link} href={`${repo}#quick-start`} target="_blank" rel="noreferrer">Quick start <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="sc-java" className="scroll-mt-16 py-20 md:py-28" aria-labelledby="sc-java-heading">
      <div className={shell}>
        <SectionHeading id="sc-java-heading" label="For developers" icon={Cpu} title="Open a connector by id." muted="Then just move files." intro="Connectors.open checks your configuration against the connector’s descriptor, applies the preset’s defaults and opens it." />
        <Tabs defaultValue="java" className="mx-auto max-w-[860px]">
          <div className="flex justify-center"><TabsList aria-label="Code examples">
            <TabsTrigger value="java">Java</TabsTrigger>
            <TabsTrigger value="maven">Maven</TabsTrigger>
            <TabsTrigger value="verify">Verify a bundle</TabsTrigger>
          </TabsList></div>
          <TabsContent value="java" className="mt-6"><CodeBlock code={javaCode} title="ArchiveReports.java" /></TabsContent>
          <TabsContent value="maven" className="mt-6">
            <CodeBlock code={mavenCode} title="pom.xml" />
            <p className="m-0 mt-4 text-center text-[15px] text-muted">Artifacts are on GitHub Packages, which asks for a token with the <code className="rounded-md bg-surface px-1.5 py-0.5 font-mono text-[.88em]">read:packages</code> scope, even for public packages.</p>
          </TabsContent>
          <TabsContent value="verify" className="mt-6">
            <CodeBlock code={verifyCode} title="Terminal" />
            <p className="m-0 mt-4 text-center text-[15px] text-muted">Bundles download from GitHub releases with no sign-in. Check the signature before you use one.</p>
          </TabsContent>
        </Tabs>
      </div>
    </section>

    <section id="sc-trust" className="scroll-mt-16 bg-night py-20 text-white md:py-28" aria-labelledby="sc-trust-heading">
      <div className={shell}>
        <SectionHeading id="sc-trust-heading" dark label="Trust" icon={ShieldCheck} title="Code that touches your files" muted="should earn its place." intro="A connector runs inside the host, so installing one is a trust decision. Every step from release to load is checked." />
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {trust.map(({ icon: Icon, title, text }) => <li key={title} className="rounded-[24px] bg-white/[.06] p-7">
            <Icon size={22} strokeWidth={1.6} className="text-brand" aria-hidden="true" />
            <h3 className="m-0 mt-5 text-[18px] font-semibold tracking-[-.01em]">{title}</h3>
            <p className="m-0 mt-2 text-[15px] leading-relaxed text-white/65">{text}</p>
          </li>)}
        </ul>
        <p className="m-0 mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[15px] text-white/60">
          <span className="inline-flex items-center gap-2"><Snowflake size={15} aria-hidden="true" /> Cold tiers on S3, Azure and more</span>
          <span className="inline-flex items-center gap-2"><Lock size={15} aria-hidden="true" /> Host allow-list for network access</span>
        </p>
      </div>
    </section>

    <section id="sc-faq" className="scroll-mt-16 py-20 md:py-28" aria-labelledby="sc-faq-heading">
      <div className={cn(shell, 'grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16')}>
        <div>
          <p className={eyebrow}>FAQ</p>
          <h2 id="sc-faq-heading" className={cn(displayH2, 'mt-4')}>Questions,<br /><span className="text-faint">answered.</span></h2>
          <p className="m-0 mt-5 text-[17px] leading-relaxed text-muted">Can’t find what you need? <a className="text-action hover:underline" href={`${repo}/issues`} target="_blank" rel="noreferrer">Open an issue</a> or <a className="text-action hover:underline" href={`mailto:${email}?subject=${encodeURIComponent('A question about storage connectors')}`}>ask us</a>.</p>
        </div>
        <Accordion type="single" collapsible>
          {faqs.map(item => <AccordionItem key={item.q} value={item.q}><AccordionTrigger>{item.q}</AccordionTrigger><AccordionContent>{item.a}</AccordionContent></AccordionItem>)}
        </Accordion>
      </div>
    </section>

    <section className="pb-20 md:pb-28" aria-labelledby="sc-final-heading">
      <div className="mx-auto w-full max-w-[1280px] px-3 md:px-6">
        <div className="relative overflow-hidden rounded-[32px] bg-surface px-6 py-14 text-center md:px-16 md:py-20">
          <AvailableNow />
          <h2 id="sc-final-heading" className={cn(displayH2, 'mx-auto mt-5 max-w-3xl')}>Connect the storage you already have.</h2>
          <p className="mx-auto mb-0 mt-5 max-w-2xl text-lg leading-relaxed text-muted">Browse the signed catalog, or book a call to talk through the storage you need to reach.</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <Button asChild size="lg"><a href={catalog} target="_blank" rel="noreferrer">Browse the catalog <ArrowUpRight aria-hidden="true" /></a></Button>
            <Button asChild size="lg" variant="secondary"><a href={bookingUrl} aria-haspopup="dialog" onClick={event => { event.preventDefault(); onBook(); }}>Book a 30-minute call <CalendarDays aria-hidden="true" /></a></Button>
            <a className={link} href={repo} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" /> Star on GitHub</a>
          </div>
        </div>
      </div>
    </section>
  </>;
}

export default function StorageConnectors() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return <div className="min-h-dvh bg-white font-sans text-ink">
    <a className="fixed left-4 top-[-100px] z-[100] rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-white focus:top-3" href="#sc-content" onClick={event => {
      event.preventDefault();
      document.getElementById('sc-content')?.focus();
    }}>Skip to content</a>
    <Header />
    <main id="sc-content" tabIndex={-1} className="outline-none">
      <Overview onBook={() => setBookingOpen(true)} />
    </main>
    <SiteFooter homePath={import.meta.env.BASE_URL} />
    {bookingOpen && <BookingDialog onClose={() => setBookingOpen(false)} />}
  </div>;
}
