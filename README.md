# shadcn UI SDK

Install editable React components with the shadcn CLI. The registry currently provides Button, with Vega styles and UI SDK interaction behavior.

## Install Button

Use a React 19 and Tailwind CSS v4 project initialized with shadcn. For a new app, run `pnpm dlx shadcn@latest init` first. Add the hosted registry under `registries` in your project's `components.json`.

```json
{
  "registries": {
    "@ui-sdk": "https://shadcn-ui-sdk.vercel.app/r/{name}.json"
  }
}
```

```sh
pnpm dlx shadcn@latest add @ui-sdk/button
```

The CLI installs `button.tsx` into the directory configured by `aliases.ui`. If a different Button is already there, accept the overwrite prompt to replace it at the same import path or decline to keep the existing file.

- [Button examples](docs/button-examples.md)
- [Disabled and pending behavior](docs/button-pending.md)

## Build and verify the registry

The registry build supports Node.js 20.19 or later in the 20.x line and Node.js 22.12 or later. Use the pnpm version pinned in `package.json` and install the root dependencies to build the registry.

```sh
pnpm install --frozen-lockfile
pnpm run build
```

Serve `public/` as a static directory. For local installs, run `python3 -m http.server 3000 --directory public` from the repository root and use `http://localhost:3000/r/{name}.json` for `@ui-sdk` in the consumer's `components.json`.

```sh
pnpm exec playwright install chromium
pnpm test
```

The tests require Node.js 22.12 or later for the consumer fixture. They build and serve the registry, install Button into a temporary copy of the Vite consumer, and exercise the installed source in Chromium. Set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` to use an existing Chrome installation.

### Create a shadcn project for manual testing

Run this from the repository root with Node.js 22.12 or later and internet access.

```sh
pnpm smoke:consumer
```

The command creates a Vite app with Base UI and Vega directly in the gitignored `consumer-playground/` directory and configures the public `@ui-sdk` registry. Later runs reuse the project in that directory.

Run `cd consumer-playground` and then `pnpm dlx shadcn@latest add @ui-sdk/button` when you want to replace the stock Button. Accept the overwrite prompt, then run `pnpm dev` to try it in the browser.

## Build and release the Docs Site

Use Node.js 22.12 or later for the Docs Site. From the repository root, install the registry and site dependencies, then start the site in development mode.

```sh
pnpm install --frozen-lockfile
pnpm --dir apps/docs install --frozen-lockfile
pnpm --dir apps/docs run dev
```

Build and start the production site locally.

```sh
pnpm --dir apps/docs run build
pnpm --dir apps/docs run start
```

For a release, deploy the Next.js app in `apps/docs` from the full repository so the build can read the registry source. Run both install commands and the production build command above. Both the development and production builds run the stock shadcn registry build and write its output to `apps/docs/public/r/`. The build uses the generated Button item as the source for live previews. Restart the development server to pick up registry source edits. The deployment serves that output at `/r/registry.json` and `/r/{name}.json`. The `/installation` guide uses the same site origin in its namespace configuration.

Run `pnpm --dir apps/docs test` to build the production site and test the guide, registry URLs, and installation into the Vite consumer. This suite uses the same Chromium setup as the registry tests.
