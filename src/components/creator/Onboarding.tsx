/* eslint-disable @typescript-eslint/no-explicit-any */
import { types_events } from "@/lib/shared-constants";
import { cn } from "@/lib/utils";
import { useEventStore } from "@/state/store";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import CustomInput from "../ui/custom-input";
import { Progress } from "../ui/progress";
import onboarding from "/onboard.png";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { useState, useEffect } from "react";
import { toast } from "../ui/use-toast";

const Onboarding = () => {
  const setEventType = useEventStore((state) => state.setEventType);
  const eventName = useEventStore((state) => state.eventName);
  const setOthers = useEventStore((state) => state.setOthers);
  const others = useEventStore((state) => state.others);
  const eventType = useEventStore((state) => state.eventType);
  const navigate = useNavigate();

  const axiosPrivate = useAxiosPrivate();

  const [pendingEvents, setPendingEvents] = useState(false);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    const checkCreateEvent = async () => {
      setChecking(true);
      try {
        await axiosPrivate.get("/api/events/no-pending-events");

        setChecking(false);
      } catch (error: any) {
        if (error.response?.status === 403) {
          setPendingEvents(true);
          toast({
            title: "You have reached the maximum limit of 3 pending events",
            description: "Please wait for them to be approved",
            variant: "destructive",
          });
        }
        setChecking(false);
      }
    };

    checkCreateEvent();
  }, [axiosPrivate]);

  return (
    <div className="h-screen bg-textcolor-2 relative flex md:flex-row flex-col-reverse justify-around align-middle items-center duration-500">
      <div className="absolute top-0 left-0 mt-5 ml-3">
        <Button
          className="flex gap-2"
          variant={"main"}
          onClick={() => navigate("/")}
          // disabled={isLoading}
        >
          <ChevronLeft strokeWidth={1.5} strokeOpacity={0.5} />
          Back
        </Button>
      </div>
      <div className="rounded-xl bg-white text-gray-950 shadow-sm dark:bg-gray-950 dark:text-gray-50 p-8 md:max-w-[80%] mx-2 md:mx-0 max-h-screen overflow-auto customscroll2">
        <div className="flex flex-col justify-center gap-5 rounded py-2 md:gap-16">
          <div className="space-y-2">
            <p className="text-xs font-medium">Step 1 of 3: About You</p>
            <div>
              <Progress value={33} className="h-1 w-56 bg-gray-200" />
            </div>
          </div>
          <div className="space-y-4">
            <h1 className="text-3xl font-bold .">
              Let's get to know about your Event!
            </h1>
            <h2 className="text-sm text-gray-500">
              Tell us what kind of event you want to host and we'll help make it
              happen
            </h2>
          </div>
          <div className="space-y-4">
            {pendingEvents && (
              <div>
                <p className="text-sm font-semibold text-red-500">
                  You have reached the maximum limit of 3 pending events
                </p>
                <p className="text-sm text-gray-500">
                  Please wait for them to be approved
                </p>
              </div>
            )}
            <p className="text-sm font-semibold">
              What type of events do want to host?{" "}
              <span className="text-red-500">*</span>{" "}
            </p>
            <div className="grid md:grid-cols-3 grid-cols-2 gap-5">
              {types_events.map((event) => {
                return (
                  <div
                    onClick={() => {
                      if (!pendingEvents) {
                        setEventType(event.text);
                      }
                    }}
                    className={cn(
                      "bg-gray-200 dark:bg-gray-800 duration-500 p-2 rounded-xl w-full text-center hover:bg-primary-250 dark:hover:bg-primary-700 ring-primary-250 dark:ring-primary-700 cursor-pointer hover:ring-offset-2 ring-2 ",
                      {
                        "bg-primary-250 dark:bg-primary-700":
                          event.text === eventType,
                        "cursor-not-allowed": pendingEvents,
                      }
                    )}
                    key={event.text}
                  >
                    {event.text}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <ScrollArea className="h-44">
          {eventType === "Others +" && (
            <div className="my-6 md:w-[40%]">
              <p className="text-sm font-semibold mb-3">
                Let's know what other type you have in mind !!!
              </p>
              <CustomInput
                change={others}
                id="Others"
                setChange={setOthers}
                labelClassName="dark:bg-gray-950"
              />
            </div>
          )}
          {eventType && <EventTitle />}
          {checking && (
            <div className="flex justify-center items-center mt-4">
              <p className="text-sm text-gray-500">
                Checking for pending events...
              </p>
            </div>
          )}

          <div className="mt-10 w-full">
            {eventType && eventName && (
              <Button
                className="w-full"
                disabled={pendingEvents || checking}
                onClick={() => navigate("/creator/onboarding/create-event")}
              >
                {"Continue"}
              </Button>
            )}
          </div>
        </ScrollArea>
      </div>
      <div className="flex flex-col gap-12">
        <Link to={"/"}>
          <p className="font-jolly_lodger font-bold text-5xl md:ml-20 my-8 text-white text-shadow">
            Campus Tix
          </p>
        </Link>
        <img
          src={onboarding}
          alt="aight"
          className="w-[20rem] md:block hidden mr-10"
        />
      </div>
    </div>
  );
};

export default Onboarding;

const EventTitle = () => {
  const eventName = useEventStore((state) => state.eventName);
  const setEventName = useEventStore((state) => state.setEventName);
  return (
    <section className="mt-12">
      <p className="font-semibold text-[#261b36]. text-sm mb-3">
        What name do you want for your Event?
      </p>
      <CustomInput
        inputClassName=""
        labelClassName="dark:bg-gray-950"
        id={"Event Name"}
        setChange={setEventName}
        change={eventName ?? ""}
      />
    </section>
  );
};
