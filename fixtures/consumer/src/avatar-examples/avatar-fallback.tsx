import { Avatar, AvatarFallback, AvatarImage } from "@/design/ui/avatar"

export function AvatarFallbackExample() {
  return (
    <Avatar>
      <AvatarImage src="data:image/png;base64,AA==" alt="Ada Lovelace" />
      <AvatarFallback>
        <span aria-hidden="true">AL</span>
        <span className="sr-only">Ada Lovelace</span>
      </AvatarFallback>
    </Avatar>
  )
}
