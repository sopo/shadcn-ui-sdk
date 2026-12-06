# Repository guidance

## Domain docs

This repo uses a single-context layout. Read [Domain Docs](docs/agents/domain.md) before exploring the codebase.

## Blocks and Gallery

- **Blocks.** Read the [architecture guide](docs/architecture.md#blocks) when adding or changing a Block. Compose components from the official shadcn/ui UI SDK base. For a new Block, add its registry entry, verify it installs in the Vite consumer, and add Storybook stories for meaningful states.
- **Gallery.** Read the [architecture guide](docs/architecture.md#gallery) when adding or changing a Gallery Project. Register entries in the Gallery catalog and verify the live experience.
- **Tooling.** Run installs, scripts, and package runners with pnpm. Use the [root README](README.md#build-and-verify-the-registry) for setup. The root, Docs Site, and consumer fixture have separate lockfiles.

## Verification

Run the checks for every surface the change affects, including the served registry. Run commands from the repo root.

| Affected surface | Check |
| --- | --- |
| Registry source, manifest, or consumer install | `pnpm test` |
| Docs Site or its served registry | `pnpm test:docs` |
| Storybook stories, their components, or shared examples | `pnpm test:storybook` |

Use the [root README](README.md#build-and-verify-the-registry) and [Docs Site README](apps/docs/README.md#storybook) for setup. Report which checks ran and what prevented any applicable check from running.

## Issue tracker and triage

Track issues and specs in GitHub Issues for `sopo/shadcn-ui-sdk`. Read the [issue tracker guide](docs/agents/issue-tracker.md) before reading, filing, or updating tickets. Direct requests can proceed without a ticket.

Use the five default triage labels. Read the [triage labels guide](docs/agents/triage-labels.md) when assigning a triage role.
