import DefaultWidth from "@/lib/DefaultWidth";
import { useEventStore } from "@/state/store";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Input2 } from "../ui/input";
import { Progress } from "../ui/progress";
import DateTimePicker from "./component-creator/DateTimePicker";
import LocationComp from "./component-creator/LocationComp";
import { TicketPrices } from "./component-creator/TicketPrices";
import { ChevronLeft } from "lucide-react";

const CreateEvent = () => {
  const event = useEventStore();


  const router = useNavigate();

  return (
    <div className="dark:bg-gray-950">
      <div className="bg-textcolor-1 dark:bg-gray-800 sticky top-0 z-[2]">
        <DefaultWidth className="max-w-[90vw] md:py-8 flex flex-col md:flex-row gap-2 py-2 md:gap-28">
          <h1 className="text-3xl font-bold font-jolly_lodger text-primary-300 text-shadow">
            Campus Tix
          </h1>
          <div className="space-y-2">
            <p className="text-xs font-medium dark:text-gray-50">
              Step 2 of 3: About You
            </p>
            <div>
              <Progress
                value={66}
                className="h-1 w-56 bg-gray-200 dark:bg-gray-700"
              />
            </div>
          </div>
        </DefaultWidth>
      </div>
      <div className="overflow-hidden pb-28 text-gray-950 shadow-sm dark:border-gray-800 dark:bg-gray-950 dark:text-gray-50">
        <DefaultWidth className="md:max-w-[50%] max-w-[90vw] mx-auto h-[90%] p-1 customscroll2 overflow-auto">
          <div className="pt-16 ">
            <div className="space-y-5">
              <h1 className="text-4xl font-bold text-.[#261b36]">
                {event.eventName}
              </h1>
              <div className="bg-gray-200 dark:bg-gray-700 w-max px-2 rounded-xl text-center text-sm duration-500 hover:bg-primary-250 dark:hover:bg-primary-300 ring-primary-250 hover:ring-offset-2 ring-2">
                {event.others ? event.others : event.eventType}
              </div>
              <p className="text-sm font-semibold text-.[#261b36] mb-3">
                Answer a few question about your Event and start selling tickets
                at no time !!!
              </p>
            </div>
            <div className="mt-16 bg-red-30">
              <div className="space-y-5">
                <p className="text-lg font-semibold text-.[#261b36]">
                  When does your event starts and ends?
                </p>
                <DateTimePicker />
              </div>
            </div>
            <div className="mt-16 space-y-6 bg-gren-400">
              <p className="text-lg font-semibold text-.[#261b36]">
                Where is it Located ?
              </p>
              <LocationComp />
            </div>
            <div className="mt-16 space-y-4">
              <p className="text-lg font-semibold text-.[#261b36]">
                How much do you want to charge for tickets?
              </p>
              <TicketPrices />
            </div>
            <div className="mt-16 space-y-4">
              <p className="text-lg font-semibold text-.[#261b36]">
                How many Tickets are you willing to Sell?
              </p>
              <div className="border border-gray-500 flex items-center px-3 py-2 rounded h-full relative">
                <p className="bg-white dark:bg-gray-950 px-1 absolute text-xs -top-2 font-semibold text-gray-500">
                  Total Capacity
                </p>
                <Input2
                  type="number"
                  className="border-none"
                  value={event.noTickets}
                  onChange={(e) => event.setNoTickets(e.target.valueAsNumber)}
                />
              </div>
            </div>
          </div>
        </DefaultWidth>
      </div>

      <div className="fixed bottom-0 left-0 w-full p-3 h-20 flex justify-between items-center bg-textcolor-1 dark:bg-gray-900 mt-10">
        {/* <Button
          className="px-12 text-white"
          onClick={() => window.history.back()}
        >
          Back
        </Button> */}
        <Button
          className="flex gap-2"
          variant={"secondary"}
          onClick={() => window.history.back()}
        >
          <ChevronLeft strokeWidth={1.5} strokeOpacity={0.5} />
          Back
        </Button>
        {/* <Link to={}> */}
        <Button
          className="px-12 text-white disabled:pointer-events-none "
          onClick={() => router("/creator/onboarding/upload")}
          disabled={
            !event.noTickets ||
            !event.prices ||
            !event.eventName ||
            (event.locationType == "Venue" &&
              (!event.location.venue ||
                !event.location.campus ||
                !event.location.landmark)) ||
            !event.date ||
            (event.locationType == "Online Event" &&
              !event.linkAddress?.link) ||
            !event.time
          }
        >
          Next
        </Button>
        {/* </Link> */}
      </div>
    </div>
  );
};

export default CreateEvent;
