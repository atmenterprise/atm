import CoffeeLink, { coffeeUrl } from './components/CoffeeLink';
import ProductNav, { ProductBrand, productNavLink, productNavMobileLink } from './components/ProductNav';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/accordion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Activity, ArrowRight, ArrowUpRight, BookOpen, Bot, Boxes, Braces, CalendarDays, Check, ChevronDown, CircleSlash, Coffee, Copy,
  Cpu, Database, FileJson, Gauge, Github, GitFork, Hand, History, KeyRound, Layers, ListTree, Lock, MessageSquareText, Network,
  Play, Plug, Power, Radio, RotateCcw, Route, ShieldCheck, Sparkles, Terminal, UserCheck, Workflow, Wrench,
} from 'lucide-react';
import { SiteFooter } from './components/SiteChrome';
import BookingDialog, { bookingUrl } from './components/BookingDialog';
import { langbraidUrl, releasesUrl } from './products';
import './langbraid.css';

const repo = 'https://github.com/atmenterprise/langbraid';
const docs = 'https://langbraid-docs.appsthatmatter.uk';
const doc = (path: string) => `${docs}${path}`;
const email = 'atmenterprise23@gmail.com';

const navLinks = [
  ['lb-anatomy', 'Anatomy'],
  ['lb-playground', 'Playground'],
  ['lb-code', 'Code'],
  ['lb-durable', 'Durable runs'],
  ['lb-providers', 'Providers'],
  ['lb-faq', 'FAQ'],
] as const;
const primaryNavCount = 4;

/* ---------- Shared pieces ---------- */

const javaKeywords = new Set(['record', 'class', 'void', 'new', 'return', 'if', 'for', 'try', 'catch', 'static', 'var', 'int', 'String', 'boolean', 'double']);

/** A deliberately small highlighter: comments, strings, annotations, keywords and type names. */
function highlight(code: string): ReactNode[] {
  const pattern = /(\/\/.*$|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|@[A-Za-z]+|\b[A-Za-z_]+\b)/gm;
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of code.matchAll(pattern)) {
    const token = match[0];
    const index = match.index ?? 0;
    if (index > last) out.push(code.slice(last, index));
    if (token.startsWith('//')) out.push(<span key={index} className="lb-tok-comment">{token}</span>);
    else if (token.startsWith('"') || token.startsWith("'")) out.push(<span key={index} className="lb-tok-string">{token}</span>);
    else if (token.startsWith('@')) out.push(<span key={index} className="lb-tok-annotation">{token}</span>);
    else if (javaKeywords.has(token)) out.push(<span key={index} className="lb-tok-keyword">{token}</span>);
    else if (/^[A-Z]/.test(token)) out.push(<span key={index} className="lb-tok-type">{token}</span>);
    else out.push(token);
    last = index + token.length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);
  return <button type="button" className="lb-copy" aria-label={label} onClick={() => {
    void navigator.clipboard?.writeText(text).then(() => setCopied(true), () => setCopied(false));
  }}>
    {copied ? <Check size={14} aria-hidden="true"/> : <Copy size={14} aria-hidden="true"/>}
    <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
  </button>;
}

function CodeBlock({ code, label, language = 'java', title }: { code: string; label: string; language?: 'java' | 'plain'; title?: string }) {
  return <div className="lb-code">
    {title && <div className="lb-code-bar" aria-hidden="true"><span><i/><i/><i/></span><span>{title}</span><span/></div>}
    <pre><code>{language === 'java' ? highlight(code) : code}</code></pre>
    <CopyButton text={code} label={label}/>
  </div>;
}

function AvailableNow() {
  return <Badge tone="positive"><span className="size-1.5 rounded-full bg-[#30d158]" aria-hidden="true"/>Available now</Badge>;
}

function LangBraidHeader() {
  const href = (id: string) => `${langbraidUrl}#${id}`;

  return <ProductNav
    brand={<ProductBrand logo={`${langbraidUrl}langbraid-mark.png`} name="LangBraid" tagline="BY APPS THAT MATTER"/>}
    brandHref={langbraidUrl}
    brandLabel="LangBraid by Apps That Matter, product overview"
    label="LangBraid"
    mobileLabel="LangBraid mobile"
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
          <DropdownMenuItem asChild><a href={`${releasesUrl}?product=langbraid`}><History size={16} className="text-faint" aria-hidden="true"/> Release notes</a></DropdownMenuItem>
          <DropdownMenuItem asChild><a href={docs} target="_blank" rel="noreferrer"><BookOpen size={16} className="text-faint" aria-hidden="true"/> Documentation <span aria-hidden="true" className="ml-auto text-faint">↗</span></a></DropdownMenuItem>
          <DropdownMenuItem asChild><a href={repo} target="_blank" rel="noreferrer"><Github size={16} className="text-faint" aria-hidden="true"/> GitHub <span aria-hidden="true" className="ml-auto text-faint">↗</span></a></DropdownMenuItem>
          <DropdownMenuItem asChild><a href={coffeeUrl} target="_blank" rel="noreferrer"><Coffee size={16} className="text-faint" aria-hidden="true"/> Buy us a coffee <span aria-hidden="true" className="ml-auto text-faint">↗</span></a></DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>}
    actions={<Button asChild size="sm"><a href={href('lb-start')}>Get started <ArrowRight aria-hidden="true"/></a></Button>}
    mobileLinks={close => <>
      {navLinks.map(([id, label]) => <a key={id} className={productNavMobileLink} href={href(id)} onClick={close}>{label}</a>)}
      <a className={productNavMobileLink} href={href('lb-start')} onClick={close}><ArrowRight aria-hidden="true"/> Get started</a>
      <a className={productNavMobileLink} href={`${releasesUrl}?product=langbraid`} onClick={close}>Release notes</a>
      <a className={productNavMobileLink} href={docs} target="_blank" rel="noreferrer" onClick={close}><BookOpen aria-hidden="true"/> Documentation ↗</a>
      <a className={productNavMobileLink} href={repo} target="_blank" rel="noreferrer" onClick={close}><Github aria-hidden="true"/> GitHub ↗</a>
      <CoffeeLink className={productNavMobileLink} onClick={close}/>
    </>}
  />;
}

/* ---------- Hero: an agent at work ---------- */

const heroCode = `Agent<String> support = Agent.builder("support")
        .model(ClaudeModel.builder("claude-opus-5-5").build())
        .instructions("Resolve refund requests. Follow the policy.")
        .tools(findOrder, checkPolicy, refund)
        .requireApproval("refund")
        .store(new PostgresRunStore(dataSource))
        .build();

support.run("Order A-1042 arrived broken.", this::stream);`;

const heroEvents = [
  { type: 'run_started', text: 'support', tone: 'run' },
  { type: 'text_delta', text: '“Let me look up that order…”', tone: 'text' },
  { type: 'tool_started', text: 'find_order {"id":"A-1042"}', tone: 'tool' },
  { type: 'tool_started', text: 'check_policy {"reason":"damaged"}', tone: 'tool' },
  { type: 'tool_finished', text: 'find_order · succeeded', tone: 'ok' },
  { type: 'tool_finished', text: 'check_policy · succeeded', tone: 'ok' },
  { type: 'decision_requested', text: 'refund · approval_required', tone: 'ask' },
  { type: 'run_finished', text: 'awaiting_decision', tone: 'ask' },
] as const;

function HeroVisual() {
  return <div className="lb-hero-visual">
    <div className="lb-console">
      <div className="lb-console-bar" aria-hidden="true"><span><i/><i/><i/></span><span>SupportAgent.java · run 7f3c…</span><span/></div>
      <div className="lb-console-body">
        <pre className="lb-console-code" aria-label="Java code that builds and runs a support agent"><code>{highlight(heroCode)}</code></pre>
        <div className="lb-console-events" aria-label="The run's streamed events">
          <span className="lb-kicker">Run events</span>
          <ol>
            {heroEvents.map((event, index) => <li key={index} className={`lb-ev lb-ev-${event.tone}`} style={{ animationDelay: `${0.5 + index * 0.45}s` }}>
              <b>{event.type}</b><span>{event.text}</span>
            </li>)}
          </ol>
        </div>
      </div>
    </div>
    <div className="lb-float lb-float-decision" aria-hidden="true">
      <span className="lb-float-icon"><Hand size={16}/></span>
      <span><strong>Waiting for approval</strong><small>refund · {'{"order":"A-1042","amount":49.00}'}</small></span>
      <span className="lb-float-actions"><b>Approve</b><i>Reject</i></span>
    </div>
  </div>;
}

/* ---------- Content ---------- */

const worksWith = ['Claude', 'OpenAI', 'Gemini', 'Ollama', 'Hugging Face', 'PostgreSQL', 'OpenTelemetry', 'JUnit 5', 'Spring Boot'];

const stats = [
  { value: '5', label: 'model providers behind one interface, with each one’s own features kept' },
  { value: '0', label: 'hidden prompts. Every word the framework sends to a model is yours to read and replace' },
  { value: '3', label: 'tool effects that decide, after a crash, what may run again and what needs a person' },
  { value: '2', label: 'runtime dependencies in the core: SLF4J and Jackson. No provider SDKs.' },
];

type Part = 'name' | 'model' | 'instructions' | 'tools' | 'output' | 'approval' | 'limits' | 'store' | 'observer';

const anatomyLines: { code: string; part: Part }[] = [
  { code: 'Agent<Refund> agent = Agent.builder("support")', part: 'name' },
  { code: '        .model(ClaudeModel.builder("claude-opus-5-5").build())', part: 'model' },
  { code: '        .instructions("Resolve refund requests. Follow the policy.")', part: 'instructions' },
  { code: '        .tools(findOrder, checkPolicy, refund)', part: 'tools' },
  { code: '        .output(Refund.class)', part: 'output' },
  { code: '        .requireApproval("refund")', part: 'approval' },
  { code: '        .limits(Limits.defaults().withMaxModelCalls(10))', part: 'limits' },
  { code: '        .store(new PostgresRunStore(dataSource))', part: 'store' },
  { code: '        .observer(OpenTelemetryObserver.create(openTelemetry))', part: 'observer' },
  { code: '        .build();', part: 'name' },
];

const anatomy: { id: Part; icon: typeof Bot; label: string; title: string; text: string }[] = [
  { id: 'name', icon: Bot, label: 'Agent', title: 'One builder, checked when it’s built', text: 'An agent is a name and its configuration, created once and run many times from any thread. If the model can’t do what the agent needs, such as tools or typed output, build() fails right away instead of in production.' },
  { id: 'model', icon: Cpu, label: 'Model', title: 'Any model, one interface', text: 'Claude, OpenAI, Gemini, Ollama or Hugging Face, or your own ChatModel. Each provider keeps its own features: reasoning, thinking levels, prompt caching. Retries belong to LangBraid, so every attempt is recorded.' },
  { id: 'instructions', icon: MessageSquareText, label: 'Instructions', title: 'Your prompt, sent unchanged', text: 'The system prompt is exactly what you write. The few texts LangBraid itself sends, such as repair requests and tool errors, come from a Prompts object you can read and replace.' },
  { id: 'tools', icon: Wrench, label: 'Tools', title: 'Java functions the model can call', text: 'A tool is a lambda over a record. LangBraid generates its JSON Schema, validates the model’s arguments, runs calls in parallel on virtual threads, and records an effect: read-only, idempotent or side effect.' },
  { id: 'output', icon: Braces, label: 'Output', title: 'A typed answer, not a string to parse', text: 'Ask for a record and get one. LangBraid uses the model’s native structured output, or an answer tool when it has none, and asks the model to correct an answer that doesn’t fit.' },
  { id: 'approval', icon: UserCheck, label: 'Approvals', title: 'People stay in the loop', text: 'Before a named tool runs, the run pauses and returns what it’s waiting for. A person approves, rejects or edits the arguments, from any process, minutes or days later.' },
  { id: 'limits', icon: Gauge, label: 'Limits', title: 'Agents that can’t run away', text: 'Caps on model calls, tokens, time and nesting depth. A run that reaches one stops cleanly with LimitReached, and can be cancelled from another thread at any time.' },
  { id: 'store', icon: Database, label: 'Run store', title: 'A journal for every run', text: 'Every step is written before it happens, in memory or in PostgreSQL. That journal is what lets a run pause, resume in another process, and survive a crash.' },
  { id: 'observer', icon: Activity, label: 'Telemetry', title: 'Traces for every run', text: 'Spans for the agent, each model call and each tool call, plus token and latency metrics, following OpenTelemetry’s GenAI conventions. Prompts stay out unless you opt in.' },
];

function Anatomy() {
  const [part, setPart] = useState<Part>('tools');
  const current = anatomy.find(item => item.id === part) ?? anatomy[0];

  return <div className="lb-anatomy">
    <ol className="lb-anatomy-parts" aria-label="Parts of an agent">
      {anatomy.map(({ id, icon: Icon, label }) => <li key={id}>
        <button type="button" aria-pressed={id === part} onClick={() => setPart(id)}><Icon size={17} aria-hidden="true"/>{label}</button>
      </li>)}
    </ol>
    <div className="lb-anatomy-panel">
      <div className="lb-code lb-anatomy-code">
        <div className="lb-code-bar" aria-hidden="true"><span><i/><i/><i/></span><span>SupportAgent.java</span><span/></div>
        <pre><code>{anatomyLines.map((line, index) => <span key={index} className={line.part === part ? 'lb-line lb-line-on' : 'lb-line'}>{highlight(line.code)}{'\n'}</span>)}</code></pre>
      </div>
      <div className="lb-anatomy-copy" aria-live="polite">
        <h3>{current.title}</h3>
        <p>{current.text}</p>
      </div>
    </div>
  </div>;
}

const loopStages = [
  { label: 'Build the request', text: 'Instructions, tools and the conversation so far. Nothing is ever edited, only appended.' },
  { label: 'Call the model', text: 'Through your interceptors, with retries and limits, streaming as it writes.' },
  { label: 'Run the tools', text: 'Arguments checked, approvals asked, starts journaled, calls run in parallel.' },
  { label: 'Check the answer', text: 'Parsed into your record, or sent back once for repair. Then done, or round again.' },
];

const outcomes = [
  { name: 'Completed', text: 'The answer, as a String or your record.' },
  { name: 'AwaitingDecision', text: 'The calls waiting for a person.' },
  { name: 'LimitReached', text: 'Which limit, and how far it got.' },
  { name: 'Cancelled', text: 'Stopped from another thread.' },
];

function AgentLoop() {
  return <div className="lb-loop">
    <div className="lb-loop-ring" aria-hidden="true">
      <div className="lb-loop-center"><img src={`${langbraidUrl}langbraid-mark.png`} width="56" height="56" alt=""/><strong>Agent loop</strong><small>one for every agent</small></div>
      {loopStages.map((stage, index) => <span key={stage.label} className={`lb-loop-node lb-loop-node-${index}`} style={{ animationDelay: `${index * 1.2}s` }}>{index + 1}. {stage.label}</span>)}
    </div>
    <div className="lb-loop-copy">
      <ol className="lb-loop-steps">
        {loopStages.map((stage, index) => <li key={stage.label}><span>0{index + 1}</span><div><h3>{stage.label}</h3><p>{stage.text}</p></div></li>)}
      </ol>
      <div className="lb-outcomes">
        <span className="lb-kicker">Every run ends in one of four results</span>
        <ul>{outcomes.map(item => <li key={item.name}><code>{item.name}</code><span>{item.text}</span></li>)}</ul>
      </div>
    </div>
  </div>;
}

/* ---------- Playground ---------- */

type Row = { type: string; text: string; tone: 'run' | 'text' | 'tool' | 'ok' | 'ask' | 'note' | 'end'; depth?: number };
type Scenario = { id: string; label: string; icon: typeof Bot; prompt: string; agent: string; rows: Row[]; result: string };

const scenarios: Scenario[] = [
  {
    id: 'tools', label: 'Use tools', icon: Wrench, agent: 'forecaster', prompt: 'What’s the weather in Leeds and York?',
    rows: [
      { type: 'run_started', text: 'forecaster', tone: 'run' },
      { type: 'tool_started', text: 'get_weather {"name":"Leeds"}', tone: 'tool' },
      { type: 'tool_started', text: 'get_weather {"name":"York"}', tone: 'tool' },
      { type: 'note', text: 'Both calls run in parallel on virtual threads.', tone: 'note' },
      { type: 'tool_finished', text: 'get_weather · succeeded', tone: 'ok' },
      { type: 'tool_finished', text: 'get_weather · succeeded', tone: 'ok' },
      { type: 'text_delta', text: '“Sunny and 21°C in Leeds, light rain in York.”', tone: 'text' },
      { type: 'run_finished', text: 'completed', tone: 'end' },
    ],
    result: 'RunResult.Completed<String>("Sunny and 21°C in Leeds, light rain in York.")',
  },
  {
    id: 'typed', label: 'Typed answer', icon: Braces, agent: 'airports', prompt: 'Describe Leeds Bradford Airport.',
    rows: [
      { type: 'run_started', text: 'airports', tone: 'run' },
      { type: 'message_completed', text: '{"code":"LBA","city":"Leeds"}', tone: 'text' },
      { type: 'note', text: 'Missing required field runways. LangBraid asks the model to correct it.', tone: 'note' },
      { type: 'message_completed', text: '{"code":"LBA","city":"Leeds","runways":1}', tone: 'text' },
      { type: 'note', text: 'Matches the Airport record’s schema.', tone: 'note' },
      { type: 'run_finished', text: 'completed', tone: 'end' },
    ],
    result: 'RunResult.Completed<Airport>(Airport[code=LBA, city=Leeds, runways=1])',
  },
  {
    id: 'approval', label: 'Ask a person', icon: Hand, agent: 'support', prompt: 'Order A-1042 arrived broken. Refund it.',
    rows: [
      { type: 'run_started', text: 'support', tone: 'run' },
      { type: 'tool_started', text: 'find_order {"id":"A-1042"}', tone: 'tool' },
      { type: 'tool_finished', text: 'find_order · succeeded', tone: 'ok' },
      { type: 'decision_requested', text: 'refund · approval_required', tone: 'ask' },
      { type: 'run_finished', text: 'awaiting_decision', tone: 'ask' },
      { type: 'note', text: 'Two hours later, another server calls resume(runId, approve).', tone: 'note' },
      { type: 'run_started', text: 'support · resumed', tone: 'run' },
      { type: 'tool_started', text: 'refund {"order":"A-1042","amount":49.00}', tone: 'tool' },
      { type: 'tool_finished', text: 'refund · succeeded', tone: 'ok' },
      { type: 'run_finished', text: 'completed', tone: 'end' },
    ],
    result: 'RunResult.Completed<String>("Refunded £49.00 for order A-1042.")',
  },
  {
    id: 'delegate', label: 'Delegate to an agent', icon: Network, agent: 'writer', prompt: 'Write a note about our archive policy.',
    rows: [
      { type: 'run_started', text: 'writer', tone: 'run' },
      { type: 'tool_started', text: 'researcher {"input":"archive policy"}', tone: 'tool' },
      { type: 'run_started', text: 'researcher', tone: 'run', depth: 1 },
      { type: 'tool_started', text: 'search_docs {"text":"archive policy"}', tone: 'tool', depth: 1 },
      { type: 'tool_finished', text: 'search_docs · succeeded', tone: 'ok', depth: 1 },
      { type: 'run_finished', text: 'completed', tone: 'end', depth: 1 },
      { type: 'tool_finished', text: 'researcher · succeeded', tone: 'ok' },
      { type: 'text_delta', text: '“Files untouched for a year move to cold storage…”', tone: 'text' },
      { type: 'run_finished', text: 'completed', tone: 'end' },
    ],
    result: 'RunResult.Completed<String>("Files untouched for a year move to cold storage…")',
  },
];

function Playground() {
  const [id, setId] = useState(scenarios[0].id);
  const scenario = scenarios.find(item => item.id === id) ?? scenarios[0];
  // Everything is shown until a visitor presses Run, so the page reads well without JavaScript.
  const [shown, setShown] = useState(scenario.rows.length);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearInterval(timer.current), []);

  const play = (rows = scenario.rows.length) => {
    window.clearInterval(timer.current);
    setShown(0);
    let count = 0;
    timer.current = window.setInterval(() => {
      count += 1;
      setShown(count);
      if (count >= rows) window.clearInterval(timer.current);
    }, 520);
  };
  const choose = (next: string) => {
    const nextScenario = scenarios.find(item => item.id === next) ?? scenarios[0];
    setId(next);
    play(nextScenario.rows.length);
  };
  const running = shown < scenario.rows.length;

  return <div className="lb-playground">
    <ol className="lb-scenarios" aria-label="Scenarios">
      {scenarios.map(({ id: key, label, icon: Icon, prompt }) => <li key={key}>
        <button type="button" aria-pressed={key === id} onClick={() => choose(key)}>
          <Icon size={18} aria-hidden="true"/><span><strong>{label}</strong><small>{prompt}</small></span>
        </button>
      </li>)}
    </ol>
    <div className="lb-run-panel">
      <div className="lb-run-head">
        <span><span className="lb-kicker">agent.run(…)</span><strong>“{scenario.prompt}”</strong></span>
        <button type="button" onClick={() => play()} disabled={running}><Play size={14} aria-hidden="true"/> {running ? 'Running…' : 'Run again'}</button>
      </div>
      <ol className="lb-run-rows" aria-live="polite">
        {scenario.rows.slice(0, shown).map((row, index) => <li key={`${id}-${index}`} className={`lb-ev lb-ev-${row.tone}${row.depth ? ' lb-ev-nested' : ''}`}>
          {row.tone === 'note' ? <em>{row.text}</em> : <><b>{row.type}</b><span>{row.text}</span></>}
        </li>)}
      </ol>
      <div className={running ? 'lb-run-result' : 'lb-run-result lb-run-result-on'}>
        <span className="lb-kicker">Returns</span>
        <code>{running ? '…' : scenario.result}</code>
      </div>
    </div>
  </div>;
}

/* ---------- Code tour ---------- */

const codeTour = [
  {
    id: 'agent', label: 'Agent and tools', file: 'Forecaster.java',
    title: 'Plain Java, from the first line',
    text: 'Tools are lambdas over records. LangBraid writes their JSON Schemas, checks the model’s arguments against them, and tells the model when it gets them wrong.',
    code: `record City(String name) {}

Tool weather = Tools.of("get_weather", "Today's weather in a city.", City.class,
        ToolEffect.READ_ONLY, (city, context) -> "Sunny and 21°C in " + city.name());

Agent<String> agent = Agent.builder("forecaster")
        .model(ClaudeModel.builder("claude-opus-5-5").build())
        .instructions("Use the tools. Answer in one sentence.")
        .tools(weather)
        .build();

String answer = agent.call("What is the weather in Leeds?");`,
  },
  {
    id: 'typed', label: 'Typed answers', file: 'Airports.java',
    title: 'Get a record back, not a string to parse',
    text: 'Native structured output where the model has it, an answer tool where it doesn’t, and an automatic repair if the answer doesn’t fit.',
    code: `record Airport(
        @Description("The airport's IATA code") String code,
        String city,
        int runways) {}

Agent<Airport> agent = Agent.builder("airports")
        .model(model)
        .instructions("Answer from general knowledge.")
        .output(Airport.class)
        .build();

Airport airport = agent.call("Describe Leeds Bradford Airport.");`,
  },
  {
    id: 'approval', label: 'Approvals', file: 'Writer.java',
    title: 'A person decides before it acts',
    text: 'The run pauses and returns what it is waiting for. Nothing is held in memory, so the decision can come from another process, days later.',
    code: `Agent<String> writer = Agent.builder("writer")
        .model(model)
        .tools(saveNote)
        .requireApproval("save_note")
        .store(new PostgresRunStore(dataSource))
        .build();

if (writer.run("Write a note and save it") instanceof RunResult.AwaitingDecision<String> waiting) {
    RunId runId = waiting.run();   // keep this to resume later
    PendingDecision pending = waiting.pending().getFirst();
    writer.resume(runId, List.of(pending.approve("ann@example.com")));
}`,
  },
  {
    id: 'multi', label: 'Agents as tools', file: 'Research.java',
    title: 'Agents that call agents',
    text: 'Any agent can be a tool for another, with its own model and tools. Nested runs are journaled with the caller’s and limited in depth.',
    code: `Agent<String> researcher = Agent.builder("researcher")
        .model(fastModel)
        .instructions("Answer only from the documents you find. Cite the titles.")
        .tools(search)
        .build();

Agent<String> writer = Agent.builder("writer")
        .model(strongModel)
        .instructions("Research the topic with researcher, then write and save a short note.")
        .tools(researcher.asTool("Research a topic in the documents"), save)
        .requireApproval("save_note")
        .store(store)
        .build();`,
  },
  {
    id: 'testing', label: 'Testing', file: 'ForecasterTest.java',
    title: 'Tests that never call a model',
    text: 'Script the model’s replies, run the real agent, and check exactly what it did. Or record a real run once and replay it in CI.',
    code: `@Test
void usesTheWeatherTool() {
    ScriptedModel model = ScriptedModel.of(
            toolCalls(toolCall("1", "get_weather", "{\\"name\\":\\"Leeds\\"}")),
            text("Sunny in Leeds."));
    List<String> asked = new ArrayList<>();
    Tool weather = Tools.of("get_weather", "Today's weather.", City.class,
            ToolEffect.READ_ONLY, (city, ctx) -> {
                asked.add(city.name());
                return "Sunny";
            });
    Agent<String> agent = Agent.builder("forecaster").model(model).tools(weather).build();

    assertEquals("Sunny in Leeds.", agent.call("Weather in Leeds?"));
    assertEquals(List.of("Leeds"), asked);
}`,
  },
] as const;

function CodeTour() {
  const [id, setId] = useState<(typeof codeTour)[number]['id']>(codeTour[0].id);
  const current = codeTour.find(item => item.id === id) ?? codeTour[0];

  return <Tabs className="lb-tour" value={id} onValueChange={value => setId(value as typeof id)}>
    <div className="lb-tour-tabs">
      <TabsList aria-label="LangBraid code examples">
        {codeTour.map(item => <TabsTrigger key={item.id} value={item.id}>{item.label}</TabsTrigger>)}
      </TabsList>
    </div>
    <TabsContent value={current.id} className="lb-tour-panel">
      <div className="lb-tour-copy">
        <h3>{current.title}</h3>
        <p>{current.text}</p>
      </div>
      <CodeBlock key={current.id} code={current.code} label={`Copy the ${current.label} example`} title={current.file}/>
    </TabsContent>
  </Tabs>;
}

const features = [
  { icon: Route, title: 'One agent loop', text: 'No chains or expression language. Everything an agent uses is passed to its builder: no classpath scanning, no global registry.' },
  { icon: Radio, title: 'Streaming events', text: 'Text, reasoning and tool progress as they happen, with a documented JSON format for your UI or another language.' },
  { icon: Layers, title: 'Interceptors and prompts', text: 'Wrap every model or tool call to check, change or block it, and replace any text the framework itself sends.' },
  { icon: Plug, title: 'Tools chosen per run', text: 'A ToolProvider picks tools when each run starts, for example by the signed-in user’s permissions.' },
  { icon: FileJson, title: 'Run records', text: 'Export any run as versioned JSON, a plain-text timeline or a run graph. Redact sensitive fields on export.' },
  { icon: Sparkles, title: 'Reasoning kept intact', text: 'Each provider’s reasoning and signatures are kept and sent back unchanged, so models that think keep working across tool calls.' },
];

type Effect = 'READ_ONLY' | 'IDEMPOTENT' | 'SIDE_EFFECT';
const crashTools: { tool: string; effect: Effect; resumed: string; tone: 'ok' | 'ask' }[] = [
  { tool: 'search_orders', effect: 'READ_ONLY', resumed: 'Ran again', tone: 'ok' },
  { tool: 'upsert_customer', effect: 'IDEMPOTENT', resumed: 'Ran again, same key', tone: 'ok' },
  { tool: 'send_refund', effect: 'SIDE_EFFECT', resumed: 'Waiting for a person', tone: 'ask' },
];
const crashStages = [
  { label: 'Running', detail: 'Three tools started in parallel. Each start is saved before the tool runs.' },
  { label: 'Process stopped', detail: 'The process died. The journal shows three tools started, and no results.' },
  { label: 'Resumed', detail: 'A new process resumed the run. Nothing was repeated silently.' },
] as const;

function CrashDemo() {
  const [stage, setStage] = useState(0);
  const current = crashStages[stage];
  const next = () => setStage(value => (value + 1) % crashStages.length);

  return <div className="lb-crash-demo">
    <div className="lb-crash">
      <div className="lb-crash-bar" aria-hidden="true"><span><i/><i/><i/></span><span>run 7f3c… · refunds agent</span></div>
      <div className="lb-crash-head" aria-hidden="true"><span>Tool call</span><span>Effect</span><span>Status</span></div>
      <ul className="lb-crash-rows" aria-live="polite">
        {crashTools.map(item => {
          const status = stage === 0 ? 'Running' : stage === 1 ? 'Outcome unknown' : item.resumed;
          const tone = stage === 0 ? 'run' : stage === 1 ? 'stop' : item.tone;
          return <li key={item.tool}>
            <span><Wrench size={14} aria-hidden="true"/> {item.tool}</span>
            <span><code>{item.effect}</code></span>
            <span className={`lb-chip lb-chip-${tone}`}>{status}</span>
          </li>;
        })}
      </ul>
      <div className="lb-crash-foot">
        <span><strong>{current.label}.</strong> {current.detail}</span>
        <button type="button" onClick={next}>
          {stage === 0 && <><Power size={14} aria-hidden="true"/> Stop the process</>}
          {stage === 1 && <><RotateCcw size={14} aria-hidden="true"/> Resume the run</>}
          {stage === 2 && <><RotateCcw size={14} aria-hidden="true"/> Reset demo</>}
        </button>
      </div>
    </div>
    <p className="lb-demo-note">Interactive illustration of LangBraid’s resume rules.</p>
  </div>;
}

const timeline = `Run c6f06ffc… by forecaster: completed in 0.156s, 20 tokens in, 10 out

#1 +0.073s model test/scripted: succeeded in 0.021s
    sent       1 messages
    stopped    tool_calls, 10 tokens in, 5 out
    asked for  get_weather {"name":"Leeds"}

#2 +0.104s tool get_weather: succeeded in 0.036s, after #1
    arguments  {"name":"Leeds"}
    result     Sunny and 21°C in Leeds

#3 +0.152s model test/scripted: succeeded in 0.004s, after #2
    sent       3 messages
    stopped    complete, 10 tokens in, 5 out
    said       It's sunny and 21°C in Leeds.`;

const recordJson = `{
  "format": "langbraid.run-record",
  "version": "0.1-draft",
  "run": {
    "agent": { "name": "forecaster", "fingerprint": "sha256:1e1bc3…" },
    "status": "completed",
    "usage": { "inputTokens": 20, "outputTokens": 10 }
  },
  "operations": [
    { "type": "model_call", "stopReason": "tool_calls", … },
    { "type": "tool_call", "tool": "get_weather", "effect": "read_only",
      "causedBy": ["…/1"], "arguments": { "state": "recorded", … } },
    { "type": "model_call", "stopReason": "complete", "causedBy": ["…/2"], … }
  ]
}`;

function RunRecord() {
  const [view, setView] = useState<'timeline' | 'json'>('timeline');

  return <section className="lb-wrap lb-section lb-record" aria-labelledby="lb-record-heading">
    <div>
      <span className="lb-eyebrow"><ListTree size={13} aria-hidden="true"/> Run records</span>
      <h2 id="lb-record-heading">Every run explains itself. <span>Months later.</span></h2>
      <p>Export any run and see what was sent, what came back, which tools ran with which arguments, who approved what, and why it stopped. Redact sensitive fields before you share it.</p>
      <Tabs className="lb-segment" value={view} onValueChange={value => setView(value as typeof view)}>
        <TabsList aria-label="Run record view">
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="json">JSON</TabsTrigger>
        </TabsList>
      </Tabs>
      <p className="lb-segment-note" aria-live="polite">{view === 'timeline'
        ? <>Plain text from <code>RunTimeline.render</code>, ready for a log or a bug report.</>
        : <>The documented <code>langbraid.run-record</code> format, with a published JSON Schema.</>}</p>
    </div>
    <figure className="lb-record-shot">
      <pre key={view}>{view === 'timeline' ? timeline : recordJson}</pre>
      <figcaption>Output from a scripted run{view === 'json' && ', shortened'}.</figcaption>
    </figure>
  </section>;
}

const providers = [
  { name: 'Claude', module: 'langbraid-anthropic', code: 'ClaudeModel.builder("claude-opus-5-5").build()', note: 'Effort levels, reasoning summaries, prompt caching and refusal fallback.', href: doc('/integrations/models/claude') },
  { name: 'OpenAI', module: 'langbraid-openai', code: 'OpenAiModel.builder("gpt-5.2").build()', note: 'Responses API with reasoning summaries, and nothing stored at OpenAI.', href: doc('/integrations/models/openai') },
  { name: 'Gemini', module: 'langbraid-gemini', code: 'GeminiModel.builder("gemini-3-flash-preview").build()', note: 'Gemini API or Vertex AI, with thinking levels and thought signatures.', href: doc('/integrations/models/gemini') },
  { name: 'Ollama', module: 'langbraid-ollama', code: 'OllamaModel.builder("qwen3:1.7b").build()', note: 'Local models through Ollama’s native API, with context size and thinking.', href: doc('/integrations/models/ollama') },
  { name: 'Hugging Face', module: 'langbraid-huggingface', code: 'HuggingFaceModel.builder("openai/gpt-oss-120b").build()', note: 'Inference Providers or any OpenAI-compatible server. Choose the fastest provider.', href: doc('/integrations/models/huggingface') },
];

const installs = [
  { id: 'maven', label: 'Maven', file: 'pom.xml', code: `<dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>uk.appsthatmatter.langbraid</groupId>
      <artifactId>langbraid-bom</artifactId>
      <version>0.1.0</version>
      <type>pom</type>
      <scope>import</scope>
    </dependency>
  </dependencies>
</dependencyManagement>

<dependencies>
  <dependency>
    <groupId>uk.appsthatmatter.langbraid</groupId>
    <artifactId>langbraid-anthropic</artifactId>
  </dependency>
  <dependency>
    <groupId>uk.appsthatmatter.langbraid</groupId>
    <artifactId>langbraid-test</artifactId>
    <scope>test</scope>
  </dependency>
</dependencies>` },
  { id: 'gradle', label: 'Gradle', file: 'build.gradle.kts', code: `dependencies {
    implementation(platform("uk.appsthatmatter.langbraid:langbraid-bom:0.1.0"))
    implementation("uk.appsthatmatter.langbraid:langbraid-anthropic")
    testImplementation("uk.appsthatmatter.langbraid:langbraid-test")
}` },
] as const;

function Install() {
  const [id, setId] = useState<(typeof installs)[number]['id']>('maven');
  const current = installs.find(item => item.id === id) ?? installs[0];
  return <Tabs className="lb-install-code" value={id} onValueChange={value => setId(value as typeof id)}>
    <TabsList aria-label="Build tool">
      {installs.map(item => <TabsTrigger key={item.id} value={item.id}>{item.label}</TabsTrigger>)}
    </TabsList>
    <TabsContent value={current.id}>
      <CodeBlock language="plain" code={current.code} label={`Copy the ${current.label} dependencies`} title={current.file}/>
    </TabsContent>
  </Tabs>;
}

const docLinks = [
  { icon: Sparkles, title: 'Quickstart', text: 'A streaming agent with a tool, in about 15 minutes.', href: doc('/quickstart') },
  { icon: Bot, title: 'Core concepts', text: 'Agents, runs, tools, effects, journals and run records.', href: doc('/concepts') },
  { icon: Plug, title: 'Model providers', text: 'Claude, OpenAI, Gemini, Ollama and Hugging Face, with examples.', href: doc('/integrations/models/overview') },
  { icon: UserCheck, title: 'Approvals', text: 'Pause for a person, then resume from anywhere.', href: doc('/tutorials/approvals') },
  { icon: Workflow, title: 'Architecture', text: 'The agent loop, the journal and every extension point.', href: doc('/developer/architecture') },
  { icon: Terminal, title: 'Recipes and examples', text: 'Runnable code for every feature and every provider.', href: doc('/examples/recipes') },
];

const faqs = [
  { q: 'Which Java version does it need?', a: 'Java 21 or later. LangBraid uses records, sealed types and virtual threads. It’s built and tested on Java 21 and 25.' },
  { q: 'Which models can I use?', a: 'Claude, OpenAI, Gemini, any model Ollama serves, and models on Hugging Face Inference Providers or any OpenAI-compatible server. You can also add your own provider by implementing ChatModel and passing the shared contract tests.' },
  { q: 'How is it different from LangChain4j or Spring AI?', a: 'It does less, on purpose. One agent loop instead of chains, no hidden prompts and no retrieval pipeline. In return, runs can pause and resume safely, every step is recorded in a documented format, and agents can be tested offline.' },
  { q: 'What happens if my process crashes while a tool is running?', a: 'On resume, read-only and idempotent tools run again, idempotent ones with the same key. A tool with a side effect waits for a person to decide, because nobody knows whether it took effect. LangBraid never repeats it silently.' },
  { q: 'Does it work with Spring Boot?', a: 'Yes. LangBraid is a plain library, so agents are ordinary beans. Pass your DataSource to the PostgreSQL store and your OpenTelemetry instance to the observer.' },
  { q: 'Does it send my prompts anywhere?', a: 'Only to the model provider you choose. Logs and telemetry leave prompts and tool data out unless you turn them on. Nothing is sent to Apps That Matter.' },
  { q: 'Is LangBraid free?', a: 'Yes. It’s open source under the GNU General Public License version 3. For help building agents with it, contact Apps That Matter.' },
];

/* ---------- Page ---------- */

function Overview({ onBook }: { onBook: () => void }) {
  return <>
    <section className="lb-wrap lb-hero" aria-labelledby="lb-headline">
      <div className="lb-hero-grid">
        <div>
          <div className="lb-hero-tags"><AvailableNow/><span className="lb-badge"><GitFork size={13} aria-hidden="true"/> Open-source agent framework · Java 21</span></div>
          <h1 id="lb-headline">AI agents in Java that pause, resume <em>and explain themselves.</em></h1>
          <p>LangBraid is an agent framework for work that matters. Your agents call your tools, stop for a person’s approval, carry on safely after a crash, and leave a record of every step. Test them without calling a model, and run them on Claude, OpenAI, Gemini, Ollama or Hugging Face.</p>
          <div className="lb-actions">
            <Button asChild size="lg"><a href="#lb-start">Get started <ArrowRight aria-hidden="true"/></a></Button>
            <a className="lb-link" href={docs} target="_blank" rel="noreferrer"><BookOpen size={16}/> Read the docs <ArrowUpRight size={15}/></a>
            <a className="lb-link" href={repo} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={15}/></a>
          </div>
          <ul className="lb-assurances">
            <li><Check size={14} aria-hidden="true"/> No hidden prompts</li>
            <li><Check size={14} aria-hidden="true"/> Side effects never repeated silently</li>
            <li><Check size={14} aria-hidden="true"/> Tests run offline</li>
          </ul>
        </div>
        <HeroVisual/>
      </div>
    </section>

    <section className="lb-strip" aria-label="Works with">
      <div className="lb-wrap">
        <span>Works with</span>
        <ul>{worksWith.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </section>

    <section className="lb-wrap lb-stats" aria-label="LangBraid in numbers">
      {stats.map(stat => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}
    </section>

    <section className="lb-surface" id="lb-anatomy" aria-labelledby="lb-anatomy-heading">
      <div className="lb-wrap lb-section">
        <div className="lb-heading">
          <div><span className="lb-eyebrow"><Bot size={13} aria-hidden="true"/> Anatomy of an agent</span><h2 id="lb-anatomy-heading">Everything an agent is,<br/><span>in one builder.</span></h2></div>
          <p>A model, a prompt, tools and the guard rails around them. Pick a part to see what it does.</p>
        </div>
        <Anatomy/>
      </div>
    </section>

    <section className="lb-wrap lb-section" aria-labelledby="lb-loop-heading">
      <div className="lb-heading">
        <div><span className="lb-eyebrow"><RotateCcw size={13} aria-hidden="true"/> The agent loop</span><h2 id="lb-loop-heading">Models, tools and people.<br/><span>Braided into one run.</span></h2></div>
        <p>Every agent runs the same loop. It weaves model calls, your code and human decisions together, and keeps the thread intact when something breaks.</p>
      </div>
      <AgentLoop/>
    </section>

    <section className="lb-dark" id="lb-playground" aria-labelledby="lb-playground-heading">
      <div className="lb-wrap lb-section">
        <div className="lb-heading lb-heading-dark">
          <div><span className="lb-eyebrow"><Play size={13} aria-hidden="true"/> Playground</span><h2 id="lb-playground-heading">Watch an agent work.</h2></div>
          <p>Pick a task and run it. These are the events your application receives as it happens, and the result it gets at the end.</p>
        </div>
        <Playground/>
        <p className="lb-demo-note lb-center">Illustration. Event names and results match LangBraid’s API.</p>
      </div>
    </section>

    <section className="lb-wrap lb-section" id="lb-code" aria-labelledby="lb-code-heading">
      <div className="lb-heading">
        <div><span className="lb-eyebrow"><Terminal size={13} aria-hidden="true"/> The code</span><h2 id="lb-code-heading">Small API. <span>Nothing hidden.</span></h2></div>
        <p>Pick an example. Each one is real LangBraid code, checked against the current API.</p>
      </div>
      <CodeTour/>
    </section>

    <section className="lb-surface" aria-labelledby="lb-features-heading">
      <div className="lb-wrap lb-section">
        <div className="lb-heading">
          <div><span className="lb-eyebrow">More in the box</span><h2 id="lb-features-heading">Built for agents that do real work.<br/><span>Not just demos.</span></h2></div>
        </div>
        <div className="lb-feature-grid">
          {features.map(({ icon: Icon, title, text }) => <article key={title}>
            <Icon className="lb-feature-icon" size={22} aria-hidden="true"/>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="lb-dark" id="lb-durable" aria-labelledby="lb-durable-heading">
      <div className="lb-wrap lb-section lb-durable">
        <div>
          <span className="lb-eyebrow"><RotateCcw size={13} aria-hidden="true"/> Durable runs</span>
          <h2 id="lb-durable-heading">Crashes happen. Refunds shouldn’t happen twice.</h2>
          <p>Every step is written to an append-only journal before it happens, in memory or in PostgreSQL. Resume a run in any process, and LangBraid picks up where it stopped without repeating finished work.</p>
          <ul className="lb-checks">
            <li><Check size={15} aria-hidden="true"/><span><strong>Read-only tools</strong> simply run again.</span></li>
            <li><Check size={15} aria-hidden="true"/><span><strong>Idempotent tools</strong> run again with the same idempotency key, so your system can ignore the repeat.</span></li>
            <li><Check size={15} aria-hidden="true"/><span><strong>Tools with side effects</strong> wait for a person, because nobody knows whether they took effect.</span></li>
            <li><Check size={15} aria-hidden="true"/><span><strong>Two workers, one run?</strong> The journal’s conditional writes let exactly one carry on.</span></li>
          </ul>
          <a className="lb-link lb-light-link" href={doc('/tutorials/durable-runs')} target="_blank" rel="noreferrer">How durable runs work <ArrowUpRight size={15}/></a>
        </div>
        <CrashDemo/>
      </div>
    </section>

    <RunRecord/>

    <section className="lb-surface" id="lb-providers" aria-labelledby="lb-providers-heading">
      <div className="lb-wrap lb-section">
        <div className="lb-heading">
          <div><span className="lb-eyebrow"><Cpu size={13} aria-hidden="true"/> Model providers</span><h2 id="lb-providers-heading">Change the model. <span>Keep the agent.</span></h2></div>
          <p>Each provider is its own module, so you only ship the SDK you use. Switching is one line, and each provider’s own features stay available.</p>
        </div>
        <div className="lb-provider-grid">
          {providers.map(provider => <a key={provider.name} href={provider.href} target="_blank" rel="noreferrer">
            <div><h3>{provider.name} <ArrowUpRight size={15} aria-hidden="true"/></h3><code>{provider.module}</code></div>
            <pre>{highlight(provider.code)}</pre>
            <p>{provider.note}</p>
          </a>)}
          <a className="lb-provider-own" href={doc('/developer/custom-model-provider')} target="_blank" rel="noreferrer">
            <div><h3>Your own <ArrowUpRight size={15} aria-hidden="true"/></h3><code>ChatModel</code></div>
            <p>Implement two methods and prove it with the shared contract tests, which replay recorded traffic offline.</p>
          </a>
        </div>
      </div>
    </section>

    <section className="lb-wrap lb-section lb-architecture" aria-labelledby="lb-architecture-heading">
      <div className="lb-heading">
        <div><span className="lb-eyebrow"><Boxes size={13} aria-hidden="true"/> Architecture</span><h2 id="lb-architecture-heading">One loop, small interfaces.</h2></div>
        <p>Models, tools, stores and telemetry plug in through small Java interfaces. The core depends on nothing else.</p>
      </div>
      <figure>
        <img src={`${langbraidUrl}images/architecture.svg`} width="960" height="600" alt="LangBraid architecture: your application calls an agent; the agent loop calls models through interceptors and provider modules, runs your tools, and writes to a run store, run events, OpenTelemetry and run records." loading="lazy"/>
      </figure>
      <ul className="lb-security-list">
        <li><Lock size={18} aria-hidden="true"/><span><strong>Your keys stay yours.</strong> Credentials never appear in journals, run records, logs or errors.</span></li>
        <li><ShieldCheck size={18} aria-hidden="true"/><span><strong>Tools are untrusted until you say so.</strong> Tools default to side effects, and arguments are checked before approval and again before they run.</span></li>
        <li><CircleSlash size={18} aria-hidden="true"/><span><strong>Capabilities are never faked.</strong> An agent that needs something its model can’t do fails when it’s built, not in production.</span></li>
        <li><KeyRound size={18} aria-hidden="true"/><span><strong>Content stays out of telemetry</strong> unless you switch it on.</span></li>
      </ul>
    </section>

    <section className="lb-surface" id="lb-start" aria-labelledby="lb-install-heading">
      <div className="lb-wrap lb-section lb-install">
        <div>
          <span className="lb-eyebrow"><Terminal size={13} aria-hidden="true"/> Get started</span>
          <h2 id="lb-install-heading">Your first agent <span>in 15 minutes.</span></h2>
          <p>LangBraid 0.1.0 is on Maven Central. Add the BOM and one provider, set your API key, and run the quickstart. Java 21 or later.</p>
          <ol className="lb-start-steps">
            <li><span>1</span>Add LangBraid to your build</li>
            <li><span>2</span>Export your provider’s API key, or start Ollama</li>
            <li><span>3</span>Build an agent and call it</li>
          </ol>
          <div className="lb-actions">
            <Button asChild size="lg"><a href={doc('/quickstart')} target="_blank" rel="noreferrer">Follow the quickstart <ArrowUpRight aria-hidden="true"/></a></Button>
            <a className="lb-link" href={doc('/installation')} target="_blank" rel="noreferrer">Installation options <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <Install/>
      </div>
    </section>

    <section className="lb-wrap lb-section" aria-labelledby="lb-docs-heading">
      <div className="lb-heading">
        <div><span className="lb-eyebrow"><BookOpen size={13} aria-hidden="true"/> Documentation</span><h2 id="lb-docs-heading">Learn it in an afternoon.</h2></div>
        <p>User and developer guides, with examples for every feature and every provider.</p>
      </div>
      <div className="lb-doc-grid">
        {docLinks.map(({ icon: Icon, title, text, href }) => <a key={title} href={href} target="_blank" rel="noreferrer">
          <Icon size={20} aria-hidden="true"/>
          <span><strong>{title} <ArrowUpRight size={14} aria-hidden="true"/></strong>{text}</span>
        </a>)}
      </div>
      <div className="lb-docs-cta"><Button asChild size="lg" variant="secondary"><a href={docs} target="_blank" rel="noreferrer">Visit the documentation <ArrowUpRight aria-hidden="true"/></a></Button></div>
    </section>

    <section className="lb-surface" aria-labelledby="lb-faq-heading">
      <div className="lb-wrap lb-section lb-faq" id="lb-faq">
        <div>
          <span className="lb-eyebrow">FAQ</span>
          <h2 id="lb-faq-heading">Questions, answered.</h2>
          <p>Can’t find what you need? <a href={doc('/reference/faq')} target="_blank" rel="noreferrer">Read the full FAQ</a>, <a href={`${repo}/issues`} target="_blank" rel="noreferrer">open an issue</a> or <a href={`mailto:${email}?subject=${encodeURIComponent('A question about LangBraid')}`}>ask us</a>.</p>
        </div>
        <Accordion type="single" collapsible className="lb-faq-list">
          {faqs.map(item => <AccordionItem key={item.q} value={item.q}><AccordionTrigger>{item.q}</AccordionTrigger><AccordionContent>{item.a}</AccordionContent></AccordionItem>)}
        </Accordion>
      </div>
    </section>

    <section className="lb-wrap lb-final" aria-labelledby="lb-final-heading">
      <div>
        <AvailableNow/>
        <h2 id="lb-final-heading">Build agents you can put in front of real work.</h2>
        <p>Start with the quickstart, or book a call to talk through the agent you want to build: its tools, who approves what, and how you’ll know what it did.</p>
      </div>
      <div className="lb-final-actions">
        <Button asChild size="lg"><a href={doc('/quickstart')} target="_blank" rel="noreferrer">Get started <ArrowRight aria-hidden="true"/></a></Button>
        <Button asChild size="lg" variant="light"><a href={bookingUrl} aria-haspopup="dialog" onClick={event => { event.preventDefault(); onBook(); }}>Book a 30-minute call <CalendarDays aria-hidden="true"/></a></Button>
        <a className="lb-link" href={repo} target="_blank" rel="noreferrer"><Github size={16}/> Star on GitHub</a>
      </div>
    </section>
  </>;
}

export default function LangBraid() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return <div className="lb-page">
    <a className="lb-skip" href="#lb-content" onClick={event => {
      event.preventDefault();
      document.getElementById('lb-content')?.focus();
    }}>Skip to content</a>
    <LangBraidHeader/>
    <main id="lb-content" tabIndex={-1}>
      <Overview onBook={() => setBookingOpen(true)}/>
    </main>
    <SiteFooter homePath={import.meta.env.BASE_URL}/>
    {bookingOpen && <BookingDialog onClose={() => setBookingOpen(false)}/>}
  </div>;
}
