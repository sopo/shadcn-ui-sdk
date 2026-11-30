"use client"

import { useState } from "react"

import { Checkbox } from "@/design/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/design/ui/table"

const members = [
  { id: "olivia", name: "Olivia Martin", role: "Admin" },
  { id: "noah", name: "Noah Williams", role: "Member" },
  { id: "emma", name: "Emma Wilson", role: "Guest", disabled: true },
]

const selectableIds = members.filter((member) => !member.disabled).map((member) => member.id)

function CheckboxTable() {
  const [selected, setSelected] = useState(["olivia"])
  const allSelected = selected.length === selectableIds.length

  return (
    <Table aria-label="Project members">
      <TableHeader>
        <TableRow>
          <TableHead className="w-8">
            <Checkbox
              aria-label="Select all members"
              checked={allSelected}
              indeterminate={selected.length > 0 && !allSelected}
              onCheckedChange={(checked) => setSelected(checked ? selectableIds : [])}
            />
          </TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((member) => {
          const checked = selected.includes(member.id)

          return (
            <TableRow key={member.id} data-state={checked ? "selected" : undefined}>
              <TableCell>
                <Checkbox
                  aria-label={`Select ${member.name}`}
                  checked={checked}
                  disabled={member.disabled}
                  onCheckedChange={(checked) =>
                    setSelected((current) =>
                      checked ? [...current, member.id] : current.filter((id) => id !== member.id),
                    )
                  }
                />
              </TableCell>
              <TableCell className="font-medium">{member.name}</TableCell>
              <TableCell>{member.role}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}

export { CheckboxTable }
