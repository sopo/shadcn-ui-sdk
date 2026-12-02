import type { ComponentProps } from "react"

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/design/ui/avatar"

function AvatarTeam({ size }: { size?: ComponentProps<typeof Avatar>["size"] }) {
  return (
    <AvatarGroup>
      <Avatar size={size}>
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar size={size}>
        <AvatarImage src="https://github.com/maxleiter.png" alt="@maxleiter" />
        <AvatarFallback>LR</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
  )
}

export function AvatarGroupSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <AvatarTeam size="sm" />
      <AvatarTeam />
      <AvatarTeam size="lg" />
    </div>
  )
}
