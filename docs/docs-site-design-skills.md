# Design skills for the Docs Site

Start with **Anthropic’s `frontend-design`** and the brief below for a new design pass. Use **`impeccable`** when the work is chiefly refinement of an existing page. Run **Vercel’s `web-design-guidelines`** after implementation to check the interaction and accessibility details. [Anthropic skill](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) · [Impeccable skill](https://github.com/pbakaus/impeccable/blob/main/.agents/skills/impeccable/SKILL.md) · [Vercel skill](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md)

## Installable skills

| Skill | Where it fits | Adoption on November 28, 2026 |
| --- | --- | --- |
| **Anthropic `frontend-design`** | Sets visual direction and implements it. Its guidance on type hierarchy, line length under 80 characters, and sparse motion fits a reading surface. Give it a real docs article, the existing Inter family, and the neutral palette so its emphasis on distinctive type and hero treatments serves the brief. [Skill source](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) | [1.2M installs](https://www.skills.sh/anthropics/skills/frontend-design) · [201.7K repo stars](https://github.com/anthropics/skills) |
| **Impeccable** | For an existing article, `distill` removes excess UI, `quieter` reduces visual noise, `typeset` tightens hierarchy, and `layout` adjusts spacing. Target one page per pass. The Codex skill uses a launcher that can download its engine on first run. Its `init` workflow records project context in `PRODUCT.md`. [Skill source](https://github.com/pbakaus/impeccable/blob/main/.agents/skills/impeccable/SKILL.md) · [Command and setup reference](https://github.com/pbakaus/impeccable#usage) | [441.7K installs](https://www.skills.sh/pbakaus/impeccable/impeccable) · [118.2K repo stars](https://github.com/pbakaus/impeccable) |
| **Vercel `web-design-guidelines`** | Reviews implementation against bundled Web Interface Guidelines and reports findings by file and line. Use it for keyboard focus, heading anchors, semantics, long-content overflow, and reduced motion. Use the reference sites below to set the visual direction. [Skill source](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md) · [Bundled rules](https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/references/command.md) | [916.7K installs](https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines) · [35.1K repo stars](https://github.com/vercel-labs/agent-skills) |

The Skills CLI installs into the current project by default and requires Node.js 22.20 or later. Run the command for the skill you want from the repo root. [Skills CLI](https://github.com/vercel-labs/skills#install-a-skill) · [Source syntax](https://github.com/vercel-labs/skills/blob/main/src/source-parser.ts)

```sh
pnpm dlx skills add anthropics/skills@frontend-design --agent codex
pnpm dlx skills add pbakaus/impeccable@impeccable --agent codex
pnpm dlx skills add vercel-labs/agent-skills@web-design-guidelines --agent codex
```

## Fit for this repo

The existing [Docs Site layout](../apps/docs/app/(docs)/layout.tsx) has a sticky desktop sidebar and one main article column. The [site stylesheet](../apps/docs/app/globals.css) already defines Inter and shadcn theme tokens. Use the repo’s [shadcn skill](../.agents/skills/shadcn/SKILL.md) for component composition, [Tailwind design system skill](../.agents/skills/tailwind-design-system/SKILL.md) for tokens and responsive layout, and [Playwright skill](../.agents/skills/playwright-cli/SKILL.md) to review the result in the browser.

`geistdocs`, published in OpenAI’s Vercel plugin, targets the Geistdocs Next.js and Fumadocs template, including MDX routing and template-specific configuration. The Docs Site uses a custom Next.js layout, so the public Fumadocs layout documentation is the more direct reference for sidebar and search configuration. [Geistdocs skill source](https://github.com/openai/plugins/blob/main/plugins/vercel/skills/geistdocs/SKILL.md) · [Docs Site README](../apps/docs/README.md) · [Fumadocs layout](https://www.fumadocs.dev/docs/ui/layouts/docs)

## Brief for a first pass

> Start with the Button docs page. Give it a reading-first layout with an editorial type hierarchy, comfortable line length, and generous vertical spacing. Use the site’s Inter family, quiet neutral surfaces, and subtle token-based dividers. Keep developer examples and code blocks easy to scan. Make the sidebar’s current page clear and provide keyboard-accessible search. Where the article is long enough, try a right-hand “On this page” outline at wide widths. Keep the article and navigation usable at mobile widths. Review the result with the actual component examples in both themes.

Use Vercel’s deployment docs for search and the page outline, Notion Help for readable article hierarchy, and shadcn/ui’s Button page for the sequence of usage, previews, and code. [Vercel Docs](https://vercel.com/docs/deployments) · [Notion Help](https://www.notion.com/help/writing-and-editing-basics) · [shadcn/ui Button docs](https://ui.shadcn.com/docs/components/base/button)
