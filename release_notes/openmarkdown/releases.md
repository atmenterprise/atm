# OpenMarkdown releases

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

## 0.2.0 — MCP server on npm
Date: 2026-12-07
Download: [openmarkdown-mcp 0.2.0 on npm](https://www.npmjs.com/package/@appsthatmatter/openmarkdown-mcp/v/0.2.0)
Download: [Release on GitHub](https://github.com/atmenterprise/openMarkdown/releases/tag/openmarkdown-mcp-v0.2.0)
Summary: The OpenMarkdown agent bridge is now published to npm, so connecting your agent takes one command.

- **Published to npm** as `@appsthatmatter/openmarkdown-mcp`.
- **One-command setup** for Claude Code: `claude mcp add --transport stdio openmarkdown -- npx -y @appsthatmatter/openmarkdown-mcp`.
- Works with Codex CLI, Cursor and any other MCP client through `npx`.

## 0.1.0 — First release
Date: 2026-11-28
Download: [Open the editor](https://openmarkdown.appsthatmatter.uk/)
Download: [Release on GitHub](https://github.com/atmenterprise/openMarkdown/releases/tag/0.1.0)
Summary: A free, open-source Markdown editor that runs in your browser and that your AI agent can work in.

### AI agents
- **Agent bridge (MCP)** so Claude Code, Codex and Cursor can work in your document alongside you.
- Your agent sees your selection: which file, which words, which line.
- Every agent edit can be undone with ⌘Z or Ctrl+Z, and stays unsaved until you’ve reviewed it.

### Editor
- **Live file sync:** when an agent changes a local file, the editor updates within half a second.
- Formatting toolbar with a live split-view preview.
- Export to Markdown, plain text, PDF, Word or HTML.
- Read-only share links, tabs, drag and drop, and Light, Dark and Sepia themes.

### Privacy
- Runs in your browser with no account. The bridge only accepts connections from your own computer.
- Open source under Apache 2.0.
