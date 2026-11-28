# AGENTS.md

## Project direction

Build an independent registry of shadcn/ui components for React, powered by UI SDK. Distribute editable component source through the existing `shadcn` CLI. Use UI SDK for interactive behavior, including keyboard interaction and focus management. See the [UI SDK docs](https://ui-sdk.dev/docs) and [shadcn registry docs](https://ui.shadcn.com/docs/registry).

## Compatibility

- Use the corresponding [shadcn/ui component docs](https://ui.shadcn.com/docs/components) as the reference for the public API. Preserve the exports, JSX structure, and common props used in documented examples.
- Keep common shadcn/ui examples working with only the component import changed.
- Document any compatibility differences that UI SDK requires in the affected component's usage docs. Describe the difference and show how to adapt the example.

## First milestone

Start with `Dialog` and use it to prove the registry workflow before adding more components. Verify the following in a fresh React app.

1. Install `Dialog` from this registry using the existing `shadcn` CLI.
2. Run a [shadcn/ui Dialog example](https://ui.shadcn.com/docs/components/dialog) with only the component import changed.
3. Open the dialog using its trigger and press Escape. Verify that the dialog closes and keyboard focus returns to the trigger.
