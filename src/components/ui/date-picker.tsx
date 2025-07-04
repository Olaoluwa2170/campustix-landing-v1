import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export function DatePicker({ className, date, setDate }: { className: string, date: Date | undefined, setDate: (date: Date) => void }) {
  return (
    <div className={cn("grid gap-2 md:w-auto w-full", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "justify-between md:flex-row flex-row-reverse gap-2 text-left font-normal border-gray-200 md:w-[8.75rem] truncate",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon size={16}/>
            {date ? format(date, "LLL dd, y") : "Filter by date"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="single"
            disabled={{ before: new Date() }}
            defaultMonth={date}
            selected={date}
            onSelect={(date) => {
              if (date) {
                setDate(date);
              }
            }}
            // numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
