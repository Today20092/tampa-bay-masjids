import { ChevronDownIcon, SearchIcon } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const field = "flex flex-col gap-1.5 text-sm";

/** The controls that need JavaScript, so each one can be tried. */
export default function Controls() {
  return (
    <div className="grid max-w-xl gap-6">
      <ToggleGroup
        aria-label="Prayer schedule example"
        defaultValue={["daily"]}
        size="touch"
        variant="underline"
        className="w-full gap-4 rounded-none! border-b sm:w-fit"
      >
        <ToggleGroupItem value="daily" className="flex-1">
          Daily
        </ToggleGroupItem>
        <ToggleGroupItem
          value="jumuah"
          className="flex-1 data-pressed:border-friday data-pressed:text-friday"
        >
          Jumu‘ah
        </ToggleGroupItem>
      </ToggleGroup>

      <InputGroup size="lg">
        <InputGroupAddon>
          <SearchIcon
            aria-hidden="true"
            className="size-4 text-muted-foreground"
          />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          aria-label="Search example"
          placeholder="Search masjid or area"
        />
      </InputGroup>

      <label className={field}>
        <span className="font-semibold">Text field</span>
        <Input placeholder="Masjid name" />
      </label>
      <label className={field}>
        <span className="font-semibold">Text field with an error</span>
        <Input aria-invalid="true" defaultValue="25:99" />
        <span className="text-destructive">Enter a time such as 13:15.</span>
      </label>
      <label className={field}>
        <span className="font-semibold">Disabled field</span>
        <Input disabled defaultValue="Not editable" />
      </label>
      <label className={field}>
        <span className="font-semibold">Text area</span>
        <Textarea placeholder="What looks wrong?" />
      </label>

      <Select defaultValue="Al-Qassam">
        <SelectTrigger
          aria-label="Choose a masjid example"
          className="min-h-11"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectPopup>
          {["Al-Qassam", "ISTABA", "TMC"].map((name) => (
            <SelectItem key={name} value={name}>
              {name}
            </SelectItem>
          ))}
        </SelectPopup>
      </Select>

      <Collapsible className="rounded-lg border bg-card">
        <CollapsibleTrigger className="group flex min-h-11 w-full items-center gap-2 px-3 font-semibold">
          <ChevronDownIcon
            aria-hidden="true"
            className="size-4 group-aria-expanded:rotate-180"
          />
          Open a detail panel
        </CollapsibleTrigger>
        <CollapsibleContent>
          <p className="rounded-b-lg bg-detail p-3">
            Source, address and links sit here, on the detail colour.
          </p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
