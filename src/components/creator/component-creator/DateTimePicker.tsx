import { Input2 } from "@/components/ui/input";
import { allTimes } from "@/lib/shared-constants";
import { Clock } from "lucide-react";
import React from "react";
import { DatePickerWithRange } from "./DatePicker";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useEventStore } from "@/state/store";
import { compareTimes } from "@/lib/utils";
import { toast } from "@/components/ui/use-toast";

const DateTimePicker = () => {
  
  const setDate = useEventStore((state) => state.setDate);
  const events = useEventStore();





  return (
    <>
      <div className="flex flex-col gap-5 h-14">
        <DatePickerWithRange setDate={setDate} date={events.date} />
        <div>
          <div className="flex gap-2 w-full h-full">
            <TimeInput
              label="Start Time"
              time={events.time.from ?? ''}
              setTime={(value) => {
                if (compareTimes(undefined, value) > 0 && events.date.from?.toDateString() === new Date().toDateString()) {
                  toast({
                    title: "Current time is earlier than present time",
                    description: `Please select a time after present time ${new Date().toLocaleTimeString()}`,
                    variant: "destructive",
                  });
                } else {
                  events.setTime({
                    ...events.time,
                    from: value,
                  });

                  toast({
                    title: "Start time is set",
                    variant: "successful",
                  });
                }
              
              }}
            />
            <TimeInput
              label="End Time"
              time={events.time.to ?? ''}
              setTime={(value) => {
               if (compareTimes(events.time.from ? events.time.from : undefined, value) > 0) {
                 toast({
                  title: "End time is earlier than start time",
                  description: `Please select a time after start time ${events.time.from}`,
                  variant: "destructive",
                });
                } else {
                  events.setTime({
                    ...events.time,
                    to: value,
                  });
                  toast({
                    title: "End time is set",
                    variant: "successful",
                  });
               }
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default DateTimePicker;

type TimeInputT = {
  label: string;
  time: string;
  setTime: (b: string) => void;
};

const TimeInput: React.FC<TimeInputT> = ({ label, time, setTime }) => {
  return (
    <>
      <Popover>
        <PopoverTrigger asChild>
          <div className="border border-gray-500 flex py-1 items-center px-3 w-full rounded h-full relative">
            <p className="bg-white dark:bg-gray-950 px-1 absolute text-xs -top-2 font-semibold text-gray-500">
              {label}
            </p>
            <Clock className="" />
            <Input2
              type="text"
              role="combobox"
              aria-label="Time"
              className="border-none"
              value={time}
              // onChange={(e) => setTime(e.target.value)}
            />
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-min p-0 m-0">
          <div className="h-56 customscroll2 w-32 text-center border overflow-auto">
            <ul className="space-y-2 pt-2">
              {allTimes.map((time) => {
                return (
                  <li
                    onClick={() => {
                      setTime(time);
                    }}
                    key={time}
                    className="cursor-pointer py-2 hover:bg-gray-200 dark:hover:bg-gray-400"
                  >
                    {time}
                  </li>
                );
              })}
            </ul>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
};
