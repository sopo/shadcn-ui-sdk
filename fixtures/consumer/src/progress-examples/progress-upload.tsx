"use client"

import { useId, useState } from "react"

import { Progress, ProgressLabel, ProgressValue } from "@/design/ui/progress"
import { Slider } from "@/design/ui/stock-slider"

const totalFiles = 4

export function ProgressUpload() {
  const [value, setValue] = useState(2)
  const sliderLabelId = useId()

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Progress value={value} max={totalFiles}>
        <ProgressLabel>Files uploaded</ProgressLabel>
        <ProgressValue>
          {(formatted, uploaded) => `${uploaded} of ${totalFiles} (${formatted})`}
        </ProgressValue>
      </Progress>
      <span id={sliderLabelId} className="sr-only">Set uploaded files</span>
      <Slider
        value={[value]}
        onValueChange={(nextValue) => setValue(
          typeof nextValue === "number" ? nextValue : nextValue[0],
        )}
        min={0}
        max={totalFiles}
        aria-labelledby={sliderLabelId}
      />
    </div>
  )
}
