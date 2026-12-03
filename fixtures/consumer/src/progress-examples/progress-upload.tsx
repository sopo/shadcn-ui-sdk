"use client"

import { useId, useState } from "react"

import { Progress, ProgressLabel, ProgressValue } from "@/design/ui/progress"
import { Slider } from "@/design/ui/slider"

export function ProgressUpload() {
  const [value, setValue] = useState(2)
  const sliderLabelId = useId()

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Progress value={value} max={4}>
        <ProgressLabel>Files uploaded</ProgressLabel>
        <ProgressValue>{(formatted, uploaded) => `${uploaded} of 4 (${formatted})`}</ProgressValue>
      </Progress>
      <span id={sliderLabelId} className="sr-only">Set uploaded files</span>
      <Slider
        value={[value]}
        onValueChange={(nextValue) => setValue(
          typeof nextValue === "number" ? nextValue : nextValue[0],
        )}
        min={0}
        max={4}
        aria-labelledby={sliderLabelId}
      />
    </div>
  )
}
