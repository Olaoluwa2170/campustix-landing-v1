import { Flame } from "lucide-react";
import Eventtypebadges from "./badges/eventtypebadges";
import DateFormatter from "./DateFormatter";
import { Event } from "@/lib/react-query/query_mutation";
import { capitalizeFirstChar } from "@/lib/utils";

const EventDisplayBody = ({ event }: { event: Event }) => {
  const priceEntries = Object.entries(event.prices);

  return (
    <>
      <div className="p-2 space-y-2 space-x-3">
        <div className="pl-3 space-y-2">
          <div className="flex flex-col gap-2 items-start">
            <p className="uppercase font-bold text-[#272727] dark:text-[#f5f5f5] flex gap-2">
              {event.eventName}{" "}
              <span>
                <Flame size={20} className="text-red-600" />
              </span>
            </p>
            <Eventtypebadges type={event?.type} />
          </div>
          <p className="text-sm font-[500] text-gray-500 dark:text-gray-400">
            <DateFormatter dateString={event.date.from} />
            {event.date.to && (
              <>
                {" "}
                - <DateFormatter dateString={event.date.to} />
              </>
            )}
          </p>
        </div>
        {priceEntries.length === 0 && (
          <p className="text-xs text-gray-600 dark:text-gray-400">Free</p>
        )}
        {/* {priceEntries[0][0]} */}
        {priceEntries.length > 0 && (
          <div className="text-xs font-semibold">
            {/* {priceEntries.map(([category, price], index) => ( */}
            <p  className="dark:text-gray-400">
              {capitalizeFirstChar(priceEntries[0][0])}:{" "}
              <span className="text-[#228b22]">₦{priceEntries[0][1]}</span>
            </p>
            {/* ))} */}
          </div>
        )}
      </div>
    </>
  );
};

export default EventDisplayBody;