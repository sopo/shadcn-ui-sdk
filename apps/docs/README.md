# shadcn UI SDK Docs Site

Use Node.js 22.12 or later. From the repository root, install the registry and site dependencies, then start the Next.js app.

```sh
npm ci
npm --prefix apps/docs ci
npm --prefix apps/docs run dev
```

The build generates the live Button source from the registry item. Restart the development server to pick up registry source edits.

Build and run the production site locally.

```sh
npm --prefix apps/docs run build
npm --prefix apps/docs run start
```

Run the production HTTP and browser checks from the repository root.

```sh
npx playwright install chromium
npm --prefix apps/docs run test
```

Set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` to use an existing Google Chrome installation.

## Storybook

After installing the registry and site dependencies, run these commands from the repository root.

```sh
npm --prefix apps/docs run storybook
npm --prefix apps/docs run build-storybook
npm --prefix apps/docs exec -- playwright install chromium
npm --prefix apps/docs run test:storybook
```

The development server uses port 6006. The static build goes to `apps/docs/storybook-static/`.

The Docs Site adapts the [shadcn-animated docs app at commit 75df1e3](https://github.com/sopo/shadcn-animated/tree/75df1e32319d63cdff2de04d5a5f52de6d1aa906/apps/docs). The upstream [repository license](LICENSE) and [site license](public/LICENSE) retain the original MIT notices.
