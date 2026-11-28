# Component pages

Include descriptions and explanatory prose only when explicitly requested.

Use the [shadcn Base UI Button page](https://ui.shadcn.com/docs/components/base/button) as a layout reference. Put the component name first, then follow this order.

## 1. Live preview

Show a representative use of the Registry Component before Installation. Render the generated registry component and let readers view and copy the example code.

## 2. Installation

Show only the copyable registry install command. For Button, use `pnpm dlx shadcn@latest add @ui-sdk/button`.

## 3. Usage

Show only a minimal import and working JSX snippet. Import from the consumer’s configured shadcn UI directory. Use `@/components/ui` as the example alias when appropriate.

## 4. Examples

Include at least two distinct examples, each with a title, live preview, and copyable code that reproduces the behavior shown. Choose examples that teach different uses, such as Button variants and an async pending action.

## 5. API Reference

Use a table with **Prop**, **Type**, and **Default** columns. List only props explicitly declared by the Registry Component. For Button, list `variant` and `size`.

Add standalone links to the relevant UI SDK primitive or behavior documentation for inherited props, state, and events. For Button, link to the [UI SDK Button API Reference](https://ui-sdk.dev/docs/react/components/button#api-reference).
