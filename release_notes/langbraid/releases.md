# LangBraid releases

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

## 0.1.0 — First release
Date: 2026-12-16
Download: [Maven Central](https://central.sonatype.com/namespace/uk.appsthatmatter.langbraid)
Download: [Source on GitHub](https://github.com/atmenterprise/langbraid/releases/tag/0.1.0)
Summary: An open-source Java 21 framework for AI agents that pause for approval, survive a crash and explain every step.

- Agents with typed tools, structured output, streaming events, interceptors and replaceable prompts.
- Approvals: pause a run for a person, then resume it from any process.
- Durable runs with an append-only journal, in memory or in PostgreSQL, and resume rules set by each tool's effect.
- Run records as versioned JSON, a plain-text timeline or a run graph, with redaction on export.
- Providers for Claude, OpenAI, Gemini, Ollama and Hugging Face.
- OpenTelemetry traces and metrics, and `langbraid-test` for offline tests.
- Add it with the BOM, `uk.appsthatmatter.langbraid:langbraid-bom:0.1.0`. See the [installation guide](https://langbraid-docs.appsthatmatter.uk/installation).

### Known limitations
- The Claude, OpenAI, Gemini and Hugging Face contract tests replay responses written from each API's documentation. They haven't been recorded against the live services yet.
- An agent that requires approval can't be used as a tool.
- The run record, run event and run graph formats are still versioned `0.1-draft`.
