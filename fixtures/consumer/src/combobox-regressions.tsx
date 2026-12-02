import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@/design/ui/combobox"

type City = { district: string; label: string }

const cities: City[] = [
  { district: "Hill", label: "Twin City" },
  { district: "Lake", label: "Twin City" },
]

export function ComboboxObjectForm() {
  return (
    <form aria-label="City selection">
      <Combobox items={cities} name="city" itemToStringValue={(_city: City) => "north"}>
        <ComboboxInput aria-label="City" />
        <ComboboxContent>
          <ComboboxList>
            {(city: City) => (
              <ComboboxItem key={city.district} value={city}>
                {city.label} ({city.district})
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </form>
  )
}

const frameworks = ["Next.js", "SvelteKit", "Astro"]

function WrappedChip({ framework, explicit }: { framework: string; explicit?: boolean }) {
  return <ComboboxChip value={explicit ? framework : undefined}>{framework}</ComboboxChip>
}

export function ComboboxWrappedChips() {
  return (
    <section aria-label="Wrapped chips">
      <Combobox multiple items={frameworks} defaultValue={frameworks}>
        <ComboboxChips>
          <ComboboxValue<string[]>>
            {(values) => values.map((value) => (
              <WrappedChip key={value} framework={value} explicit={value === "SvelteKit"} />
            ))}
          </ComboboxValue>
          <ComboboxChipsInput />
        </ComboboxChips>
        <ComboboxContent />
      </Combobox>
    </section>
  )
}

export function ComboboxSeparateTrigger() {
  return (
    <section aria-label="Separate trigger">
      <Combobox items={frameworks}>
        <div className="flex items-center gap-6">
          <ComboboxTrigger>Show frameworks</ComboboxTrigger>
          <ComboboxInput aria-label="Search frameworks" showTrigger={false} />
        </div>
        <ComboboxContent>
          <ComboboxList />
        </ComboboxContent>
      </Combobox>
    </section>
  )
}

type LabeledItem = (City & { value?: string }) | number | string

const labeledItems: LabeledItem[] = [
  ...cities,
  { district: "Forest", label: "Forest", value: "forest" },
  42,
  "42",
]

export function ComboboxLabelOnly() {
  return (
    <form aria-label="Options with a label mapper">
      <Combobox
        items={labeledItems}
        name="option"
        itemToStringLabel={(item: LabeledItem) => typeof item === "object" ? item.label : "Code"}
      >
        <ComboboxInput aria-label="Labeled option" />
        <ComboboxContent>
          <ComboboxList>
            {(item: LabeledItem) => {
              const name = typeof item === "object" ? item.district : `Code (${typeof item})`
              return <ComboboxItem key={name} value={item}>{name}</ComboboxItem>
            }}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </form>
  )
}

const groups = [{ label: "Cities", items: ["Tokyo"] }]

export function ComboboxEmptyGroup() {
  return (
    <section aria-label="Empty query group">
      <Combobox items={groups} emptyItems={[{ type: "group", label: "0", items: ["Recent"] }]}>
        <ComboboxInput aria-label="City filter" />
        <ComboboxContent>
          <ComboboxList<(typeof groups)[number]>>
            {(group) => (
              <ComboboxGroup key={group.label} items={group.items}>
                <ComboboxLabel>{group.label}</ComboboxLabel>
                <ComboboxCollection<string>>
                  {(city) => <ComboboxItem key={city} value={city}>{city}</ComboboxItem>}
                </ComboboxCollection>
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </section>
  )
}
