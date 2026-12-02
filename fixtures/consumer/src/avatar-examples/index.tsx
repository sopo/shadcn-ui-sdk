import { AvatarBadges } from "./avatar-badge-sizes"
import { AvatarBasic } from "./avatar-basic"
import { AvatarDropdown } from "./avatar-dropdown"
import { AvatarFallbackExample } from "./avatar-fallback"
import { AvatarGroupSizes } from "./avatar-group-sizes"
import { AvatarSizes } from "./avatar-sizes"

export function AvatarExamples() {
  return (
    <main className="grid justify-items-start gap-6 p-6">
      <section aria-label="Basic">
        <AvatarBasic />
      </section>
      <section aria-label="Fallback">
        <AvatarFallbackExample />
      </section>
      <section aria-label="Sizes">
        <AvatarSizes />
      </section>
      <section aria-label="Badge">
        <AvatarBadges />
      </section>
      <section aria-label="Groups">
        <AvatarGroupSizes />
      </section>
      <section aria-label="Dropdown">
        <AvatarDropdown />
      </section>
    </main>
  )
}
