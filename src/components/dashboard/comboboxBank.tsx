import { Check, ChevronsUpDown } from "lucide-react";
import { Dispatch, SetStateAction, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { toast } from "../ui/use-toast";

type ComboboxProps = {
  placeholder: string;
  data: { name: string; code: string }[];
  setValue: Dispatch<SetStateAction<{ name: string; code: string } | null>>;
  value: { name: string; code: string } | null;
  dropdownWidth: string;
};

export function ComboboxBank({
  placeholder,
  data,
  dropdownWidth,
  setValue: setVal,
  value: initialValue,
}: ComboboxProps) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(initialValue?.name || "");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full font-normal justify-between"
        >
          {value
            ? data.find(
                (data) => data.name.toLowerCase() === value.toLowerCase()
              )?.name
            : placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="p-0" align="start" sideOffset={4}>
        <Command className={dropdownWidth}>
          <CommandInput
            placeholder={placeholder}
          />
          <CommandList>
            <CommandEmpty>No banks found.</CommandEmpty>
            <CommandGroup>
              {data.map((framework) => (
                <CommandItem
                  key={framework.code}
                  value={framework.name}
                  onSelect={(currentValue) => {
                    setValue(currentValue);
                    setVal(framework);
                    setOpen(false);
                    toast({
                      title: "Bank selected",
                      description: "Bank selected successfully",
                    });
                  }}
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === framework.name ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {framework.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
