# shadcn UI SDK Docs Site

Install dependencies from the repository root and start the Next.js app.

```sh
npm ci
npm run dev -w apps/docs
```

Build and run the production site locally.

```sh
npm run build -w apps/docs
npm run start -w apps/docs
```

Run the production HTTP and browser checks from the repository root.

```sh
npx playwright install chromium
npm run test -w apps/docs
```

Set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` to use an existing Google Chrome installation.

The Docs Site adapts the [shadcn-animated docs app at commit 75df1e3](https://github.com/sopo/shadcn-animated/tree/75df1e32319d63cdff2de04d5a5f52de6d1aa906/apps/docs). The upstream [repository license](LICENSE) and [site license](public/LICENSE) retain the original MIT notices.
