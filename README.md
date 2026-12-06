# shadcn UI SDK

Installable screens and layouts built with the official shadcn/ui UI SDK base, and a Gallery of interactive projects built with UI SDK.

## Project structure

- [Blocks manifest](registry/blocks/registry.json) registers editable Blocks for the stock shadcn CLI. Keep each Block's source in its own folder under `registry/blocks/`.
- [Gallery catalog](apps/docs/app/gallery/projects.ts) lists projects and links to their live experiences. Use `apps/docs/app/gallery/<slug>/` for projects hosted on this site.
- [Docs Site](apps/docs/README.md) serves `/blocks`, `/gallery`, `/installation`, and the generated registry at `/r/registry.json`.

Both catalogs start empty. The standalone component catalog has been retired. For basic components, use a shadcn/ui project configured with `--base ui-sdk` and install the official components through the shadcn CLI.

## Build and verify the registry

Use Node.js 22.12 or later and the pnpm version pinned in `package.json`. Run commands from the repository root.

```sh
pnpm setup:deps
pnpm setup:browsers
pnpm test
pnpm test:docs
pnpm test:storybook
```

Run `pnpm dev` for the site, or `pnpm run build` and `pnpm serve:registry` to build and serve registry files from `public/r/` with Python 3.

## Try a Block in a consumer project

Run `pnpm smoke:consumer` to create an ignored Vite playground configured for the official UI SDK base and the hosted registry. For local installs, point the playground's `@ui-sdk` registry to `http://localhost:3000/r/{name}.json` while serving the registry. Use the command on the Block listing once the item has been published.
