# Install components into the consumer's configured shadcn UI directory

Superseded by [ADR 0004](0004-use-the-official-shadcn-ui-sdk-base-for-blocks.md).

Use the consumer's `aliases.ui` directory as the installation target. Button targets `@ui/button.tsx` so that consumers replacing an existing shadcn Button can keep their imports. The registry namespace selects our item, and the stock CLI asks before replacing a different file at the same target.

[Registry file targets](https://ui.shadcn.com/docs/registry/registry-item-json#target) · [CLI overwrite behavior](https://github.com/shadcn-ui/ui/blob/main/packages/registry/src/updaters/update-files.ts)
