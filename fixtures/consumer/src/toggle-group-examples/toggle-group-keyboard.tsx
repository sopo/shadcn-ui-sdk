import { ToggleGroup, ToggleGroupItem } from "@/design/ui/toggle-group"

export function ToggleGroupKeyboard() {
  return (
    <ToggleGroup
      aria-label="Publication status"
      defaultValue={["draft"]}
      orientation="vertical"
      loopFocus={false}
      spacing={0}
      variant="outline"
    >
      <ToggleGroupItem value="draft">Draft</ToggleGroupItem>
      <ToggleGroupItem value="review" disabled>In review</ToggleGroupItem>
      <ToggleGroupItem value="published">Published</ToggleGroupItem>
    </ToggleGroup>
  )
}
