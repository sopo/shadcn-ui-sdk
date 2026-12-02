import { Separator } from "@/design/ui/separator"

export function SeparatorDecorative() {
  return (
    <div className="flex items-center gap-3 text-sm">
      <a className="underline" href="https://ui.shadcn.com/docs/installation">shadcn/ui</a>
      <Separator decorative orientation="vertical" render={<span />} />
      <a className="underline" href="https://ui-sdk.dev/docs/react/installation">UI SDK</a>
    </div>
  )
}
