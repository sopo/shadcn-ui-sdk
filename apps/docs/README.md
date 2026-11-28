# shadcn UI SDK Docs Site

Use Node.js 22.12 or later and the pnpm version pinned in `package.json`. From the repository root, install the registry and site dependencies, then start the Next.js app.

```sh
pnpm install --frozen-lockfile
pnpm --dir apps/docs install --frozen-lockfile
pnpm --dir apps/docs run dev
```

The build generates the live Button source from the registry item. Restart the development server to pick up registry source edits.

Build and run the production site locally.

```sh
pnpm --dir apps/docs run build
pnpm --dir apps/docs run start
```

Run the production HTTP and browser checks from the repository root. The Docs Site suite uses the root Playwright runner because it shares the consumer test harness with the registry suite.

```sh
pnpm exec playwright install chromium
pnpm --dir apps/docs test
```

Set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` to use an existing Google Chrome installation.

## Storybook

After installing the registry and site dependencies, run these commands from the repository root.

```sh
pnpm --dir apps/docs run storybook
pnpm --dir apps/docs run build-storybook
pnpm --dir apps/docs exec playwright install chromium
pnpm --dir apps/docs test:storybook
```

The development server uses port 6006. The static build goes to `apps/docs/storybook-static/`.

The Docs Site adapts the [shadcn-animated docs app at commit 75df1e3](https://github.com/sopo/shadcn-animated/tree/75df1e32319d63cdff2de04d5a5f52de6d1aa906/apps/docs). The upstream [repository license](LICENSE) and [site license](public/LICENSE) retain the original MIT notices.
