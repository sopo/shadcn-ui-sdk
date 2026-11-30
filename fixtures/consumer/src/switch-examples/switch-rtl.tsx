import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@/design/ui/field"
import { Switch } from "@/design/ui/switch"

export function SwitchRtl() {
  const dir = "rtl"
  const t = {
    label: "المشاركة عبر الأجهزة",
    description: "يتم مشاركة التركيز عبر الأجهزة، ويتم إيقاف تشغيله عند مغادرة التطبيق.",
  }

  return (
    <Field orientation="horizontal" className="max-w-sm" dir={dir}>
      <FieldContent>
        <FieldLabel htmlFor="switch-focus-mode-rtl" dir={dir}>
          {t.label}
        </FieldLabel>
        <FieldDescription dir={dir}>{t.description}</FieldDescription>
      </FieldContent>
      <Switch id="switch-focus-mode-rtl" dir={dir} />
    </Field>
  )
}
