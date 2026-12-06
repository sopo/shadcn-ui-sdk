# Use UI SDK primitives behind the registry component API

Superseded by [ADR 0004](0004-use-the-official-shadcn-ui-sdk-base-for-blocks.md).

Registry components own their public API and Tailwind styles. They use UI SDK's unstyled React primitives wherever those cover the required interaction and accessibility, and compose UI SDK behaviors for gaps.

Shadcn/ui's Base UI variant is the reference for the exports, JSX structure, and props needed by supported examples. Both Base UI and UI SDK use a `render` prop for composition, so we start with the closest API and document any differences. Registry components ship a single default Tailwind style based on Vega and use the consumer's existing shadcn theme tokens for light and dark themes.
