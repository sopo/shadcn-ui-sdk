"use client"

import { useState } from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/design/ui/tabs"

export function TabsControlled() {
  const [value, setValue] = useState<string | null>("activity")

  return (
    <div className="grid justify-items-start gap-4">
      <Tabs value={value} onValueChange={setValue} activation="automatic">
        <TabsList aria-label="Project information">
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>
        <TabsContent value="details">View the project details.</TabsContent>
        <TabsContent value="activity">Review the latest project activity.</TabsContent>
      </Tabs>
      <button type="button" className="text-sm underline" onClick={() => setValue("activity")}>
        Show activity
      </button>
    </div>
  )
}
