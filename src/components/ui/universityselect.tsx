import { Check, ChevronsUpDown, Search } from "lucide-react";
import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useGetUniversities } from "@/lib/react-query/query_mutation";
import { cn } from "@/lib/utils";
import { Dispatch } from "react";

export function UniversitySelect({
  setCampus,
}: {
  setCampus: Dispatch<React.SetStateAction<string>>;
}) {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState("");
  const [search, setSearch] = React.useState("");
  const {
    data: universities,
    isLoading: isUniversitiesLoading,
    refetch,
  } = useGetUniversities(search);

  React.useEffect(() => {
    value
      ? setCampus(
          universities?.universities?.find(
            (university: { abbreviation: string; name: string }) =>
              university.abbreviation === value
          )?.name
        )
      : setCampus("");
  }, [value, universities, setCampus]);

  const handleSearch = (search: string) => {
    setSearch(search);
    refetch();
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="min-w-[200px] w-full justify-between border-gray-200 text-center gap-2 md:w-[12.5rem] truncate"
        >
          {value
            ? universities?.universities?.find(
                (university: { abbreviation: string; name: string }) =>
                  university.abbreviation === value
              )?.name
            : "Select Campus..."}
          <ChevronsUpDown className="opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="min-w-[200px] p-0">
        <Command>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
            <Input
              type="text"
              value={search}
              onChange={(e) => {
                handleSearch(e.target.value);
              }}
              placeholder="Search university..."
              className="h-9 pl-8 focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>
          <CommandList>
            <CommandGroup>
              {isUniversitiesLoading ? (
                <p className="text-gray-500 text-sm p-2">Loading...</p>
              ) : universities?.universities?.length === 0 ? (
                <CommandEmpty>No university found.</CommandEmpty>
              ) : (
                universities?.universities?.map(
                  (university: { abbreviation: string; name: string }) => (
                    <CommandItem
                      key={university.abbreviation}
                      value={university.abbreviation}
                      onSelect={(currentValue) => {
                        setValue(currentValue === value ? "" : currentValue);
                        setOpen(false);
                      }}
                    >
                      {university.name}
                      <Check
                        className={cn(
                          "ml-auto",
                          value === university.abbreviation
                            ? "opacity-100"
                            : "opacity-0"
                        )}
                      />
                    </CommandItem>
                  )
                )
              )}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
