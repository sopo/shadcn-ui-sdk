import { ToggleGroup, ToggleGroupItem } from "@/design/ui/toggle-group"

export function ToggleGroupStyles() {
  return (
    <div className="flex flex-col gap-4">
      <ToggleGroup aria-label="Spaced" variant="outline">
        <ToggleGroupItem value="first">First</ToggleGroupItem>
        <ToggleGroupItem value="last">Last</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup aria-label="Connected" variant="outline" size="sm" spacing={0}>
        <ToggleGroupItem value="first">First</ToggleGroupItem>
        <ToggleGroupItem value="middle">Middle</ToggleGroupItem>
        <ToggleGroupItem value="last" size="lg" variant="default">
          Last
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}
