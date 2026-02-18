"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Building2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const warehouses = [
  {
    value: "central-jakarta",
    label: "Central Jakarta Hub",
  },
  {
    value: "west-logistics",
    label: "West Logistics Center",
  },
  {
    value: "south-bonded",
    label: "South Bonded Warehouse",
  },
];

export function WarehouseSwitcher() {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState("central-jakarta");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          <Building2 className="mr-2 h-4 w-4" />
          {value
            ? warehouses.find((w) => w.value === value)?.label
            : "Select warehouse..."}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0">
        <Command>
          <CommandInput placeholder="Search warehouse..." />
          <CommandList>
            <CommandEmpty>No warehouse found.</CommandEmpty>
            <CommandGroup>
              {warehouses.map((w) => (
                <CommandItem
                  key={w.value}
                  value={w.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === w.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {w.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
