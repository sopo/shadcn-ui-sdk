# Repository guidance

## Domain docs

This repo uses a single-context layout. Read [Domain Docs](docs/agents/domain.md) before exploring the codebase.

## Technology stack

- **Registry.** The stock shadcn CLI packages and installs editable React 19 components written in TypeScript. Registry Components use UI SDK React primitives and core behaviors with Tailwind CSS v4, Vega styling, and the consumer's shadcn theme tokens.
- **Docs Site.** `apps/docs/` uses the Next.js App Router and hosts the registry and live examples. Storybook uses the Next.js Vite framework and runs browser tests through Vitest.
- **Consumer verification.** `fixtures/consumer/` is a Vite app. Playwright checks the installed components and the production Docs Site in Chromium.
- **Tooling.** Use pnpm for all dependency installs, scripts, and package runners. The root, Docs Site, and consumer fixture each pin pnpm in `package.json` and have separate `pnpm-lock.yaml` files. See the [root README](README.md#build-and-verify-the-registry) for Node.js, install, and browser setup.

## Registry changes

- Edit item metadata, dependencies, and install targets in `registry.json`. Edit component source in `registry/ui/`. Fix preview bugs in the source component, example, or generator that produces them. Regenerate `public/r/`, `apps/docs/public/r/`, and `apps/docs/components/generated/` through the corresponding builds. See the [registry architecture](docs/architecture.md).
- Preserve [documented-example compatibility](GLOSSARY.md#language). Use the Base UI variant of shadcn/ui as the public API reference and UI SDK primitives and behaviors for interaction and accessibility. Preserve installation through the consumer's `aliases.ui`. See the [component API ADR](docs/adr/0002-use-ui-sdk-primitives-behind-the-registry-component-api.md) and [installation target ADR](docs/adr/0003-use-the-consumers-configured-ui-directory.md).
- Start with applicable reference examples for usage, variants, states, and composition. Use stock shadcn companion components when an example needs one. If a reference example needs a change beyond its import, flag the difference before narrowing support and document approved differences and migration steps in the component's usage docs.
- Treat an unqualified request to add a Registry Component as a request to ship it. Add the registry entry, consumer install coverage, a Docs Site page with usage examples, and Storybook stories for meaningful states and interactions. Follow the requested scope for work on a specific part of a component.
- Follow the [component page guide](docs/agents/component-pages.md) when creating or updating a Registry Component page on the Docs Site.

## Verification

Run the checks for every surface the change affects, including generated previews and the served registry. Run commands from the repo root.

| Affected surface | Check |
| --- | --- |
| Registry source, manifest, or consumer install | `pnpm test` |
| Docs Site or its served registry | `pnpm test:docs` |
| Storybook stories, their components, or shared examples | `pnpm test:storybook` |

Use the [root README](README.md#build-and-verify-the-registry) and [Docs Site README](apps/docs/README.md#storybook) for setup. Report which checks ran and what prevented any applicable check from running.

## Issue tracker and triage

Track issues and specs in GitHub Issues for `sopo/shadcn-ui-sdk`. Read the [issue tracker guide](docs/agents/issue-tracker.md) before reading, filing, or updating tickets. Direct requests can proceed without a ticket.

Use the five default triage labels. Read the [triage labels guide](docs/agents/triage-labels.md) when assigning a triage role.
