# shadcn UI SDK Docs Site

Use Node.js 22.12 or later and the pnpm version pinned in `package.json`. Install dependencies and start the Next.js app from the repository root.

```sh
pnpm setup:deps
pnpm dev
```

The site builds its registry into `apps/docs/public/r/` before development startup and production builds. Restart the development server after changing the Blocks manifest or source.

```sh
pnpm build:docs
pnpm start
pnpm setup:browsers
pnpm test:docs
```

Set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` to use an existing Chrome installation for the production checks.

## Storybook

```sh
pnpm storybook
pnpm build:storybook
pnpm test:storybook
```

The development server uses port 6006. The static build goes to `apps/docs/storybook-static/`.

The site adapts the [shadcn-animated docs app](https://github.com/sopo/shadcn-animated/tree/75df1e32319d63cdff2de04d5a5f52de6d1aa906/apps/docs). The upstream [repository license](LICENSE) and [site license](public/LICENSE) retain the original MIT notices.
