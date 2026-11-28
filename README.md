# shadcn UI SDK

Install editable React components with the shadcn CLI. The registry currently provides Button, with Vega styles and UI SDK interaction behavior.

## Install Button

Use a React 19 and Tailwind CSS v4 project initialized with shadcn. For a new app, run `npx shadcn@latest init` first. Add the namespace under `registries` in your project's `components.json`, using the address where you serve the registry.

```json
{
  "registries": {
    "@ui-sdk": "http://localhost:3000/r/{name}.json"
  }
}
```

```sh
npx shadcn@latest add @ui-sdk/button
```

The CLI installs `button.tsx` into the directory configured by `aliases.ui`. If a different Button is already there, accept the overwrite prompt to replace it at the same import path or decline to keep the existing file.

- [Button examples](docs/button-examples.md)
- [Disabled and pending behavior](docs/button-pending.md)

## Build and verify the registry

```sh
npm ci
npm run build
```

Serve `public/` as a static directory. For local installs, run `python3 -m http.server 3000 --directory public` from the repository root.

```sh
npx playwright install chromium
npm test
```

The tests build and serve the registry, install Button into a temporary copy of the Vite consumer, and exercise the installed source in Chromium. Set `PLAYWRIGHT_CHROMIUM_CHANNEL=chrome` to use an existing Chrome installation.
