/* eslint-disable @typescript-eslint/no-explicit-any */
import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useEventStore } from "@/state/store";

export function DatePickerWithRange({
  className,
  setDate,
  date,
}: React.HTMLAttributes<HTMLDivElement> | any) {
  const setTime = useEventStore(state => state.setTime);

  const handleDateSelect = (newDate: any) => {
    setDate(newDate);
    if (newDate?.from && newDate.from.toDateString() === new Date().toDateString()) {
      setTime({ from: undefined, to: undefined });
    }
  };

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "justify-start text-left border relative py-3 border-gray-500 h-full font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <p className="bg-white dark:bg-inherit px-1 absolute text-xs -top-2 font-semibold text-gray-500">
              Date
            </p>
            <CalendarIcon className="mr-2 h-4 w-4" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, "LLL dd, y")} -{" "}
                  {format(date.to, "LLL dd, y")}
                </>
              ) : (
                format(date.from, "LLL dd, y")
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            showOutsideDays={false}
            disabled={{ before: new Date() }}
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={handleDateSelect}
            numberOfMonths={1}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
