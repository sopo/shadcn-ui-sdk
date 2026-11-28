# Distribute editable source through an independent shadcn registry

We will publish an independent React registry and use the stock shadcn CLI to install editable component source into consumer projects. This reuses the installation workflow developers know and lets us release UI SDK components on our own schedule.

The initial installation workflow is `shadcn add` in an initialized shadcn/ui project using React 19 and Tailwind CSS v4. A new project uses stock `shadcn init` first, so the initial registry can ship components independently of project setup.
