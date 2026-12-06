# Blocks and Gallery architecture

The Next.js Docs Site hosts two catalogs on the same deployment. [ADR 0004](adr/0004-use-the-official-shadcn-ui-sdk-base-for-blocks.md) records the change from the standalone component catalog.

## Blocks

Define items as `registry:block` in [the Blocks manifest](../registry/blocks/registry.json). Place each Block's React source in a folder beside that manifest and use paths relative to the manifest. Compose official shadcn/ui components for the UI SDK base. Declare stock components by their bare names in `registryDependencies` and let the CLI resolve them for the consumer's base and aliases. Keep the Block's own files separate from the consumer's primitive files.

The root manifest includes the Blocks manifest. The stock shadcn CLI builds the catalog and item JSON. The wrapper removes retired JSON payloads after a successful build. The Docs Site runs this build before startup in development and before its production build. The Blocks page reads the built catalog and derives install commands from the registered names.

The Vite consumer fixture uses the official UI SDK base and a custom `aliases.ui` directory. Verify new Blocks in the fixture with real CLI installs and sample data.

## Gallery

Add each project to [the Gallery catalog](../apps/docs/app/gallery/projects.ts) with its title, description, and live URL. Put projects hosted on this site under `apps/docs/app/gallery/<slug>/` and link to that route. Gallery entries are published through the site.
