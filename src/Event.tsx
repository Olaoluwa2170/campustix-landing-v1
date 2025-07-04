import { ChevronLeft, Dot, MapPin } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import CheckoutTab from "./components/CheckoutTab";
import DateFormatter from "./components/DateFormatter";
import { MainNav } from "./components/LandingPage";
import ShareButton from "./components/Share";
import { EventSkeleton } from "./components/skeletons/eventDetail";
import { Avatar, AvatarFallback, AvatarImage } from "./components/ui/avatar";
import { Button } from "./components/ui/button";
import DefaultWidth from "./lib/DefaultWidth";
import { useGetEventsById } from "./lib/react-query/query_mutation";
import { locationType } from "./lib/utils";
import TicketDisplay from "./components/event/TicketDisplay";

const Event = () => {
  // eslint-disable-next-line prefer-const
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: event, isLoading } = useGetEventsById(id);
  // console.log(event, "event");
  return (
    <>
      <MainNav />
      <div className="max-w-[95%] mt-5 ml-auto">
        <Button
          className="flex gap-2"
          variant={"secondary"}
          onClick={() => navigate(-1)}
          disabled={isLoading}
        >
          <ChevronLeft strokeWidth={1.5} strokeOpacity={0.5} />
          Back
        </Button>
      </div>
      {isLoading ? (
        <EventSkeleton />
      ) : (
        <section className="mb-8 dark:mb-0 flex dark:bg-gray-90 max-h-screen. .overflow-auto">
          <DefaultWidth className="max-w-[90%] md:max-w-[85%] lg:max-w-[71.25rem] relative">
            <div className="mt-10 relative">
              <div className="p-2 rounded-full bg-white absolute right-3 top-3 hover:scale-105 duration-500 cursor-pointer">
                <ShareButton url={window.location.href} />
              </div>
              <img
                src={event?.bgImage ?? ""}
                alt="background image"
                className="w-full bg-cover bg-center h-[25rem] mx-auto border rounded object-cover"
              />
            </div>
            <div className="">
              <div className="flex lg:flex-row flex-col-reverse items-center lg:justify-between">
                <div className="lg:w-[65%] mr-auto w-full lg:overflow-scroll. .lg:max-h-[30vh]">
                  <p className="font-bold text-[1.375rem] leading-[26px] pt-10 max-w-[500px] pb-3 text-[#261b36] dark:text-white">
                    {event?.eventName}
                  </p>
                  <div className="flex md:flex-row flex-col md:items-center text-gray-800 dark:text-gray-300">
                    <div className="flex gap-2">
                      <p className="flex gap-2 text-sm font-medium">
                        {event?.date && 'from' in event.date && 'to' in event.date && (
                          <>
                            <DateFormatter dateString={event.date.from} /> -{" "}
                            <DateFormatter dateString={event.date.to} />
                          </>
                        )}
                      </p>
                      <Dot />
                      <p className="text-sm font-medium">
                        {/* {`${event?.time}`.split(/(AM|PM)/)[0]}{" "} */}
                        {event?.time && 'from' in event.time && 'to' in event.time && (
                          <>
                            <span className="text-xs font-light">
                              {event.time.from}
                            </span>{" "}
                            -
                            <span className="text-xs font-light">
                              {event.time.to}
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                    <Dot  className="hidden md:block"/>
                    <div className="text-sm font-medium">
                      {event?.locationType === locationType.online && (
                        // Handle online events, with clickable link
                        <div className="flex gap-2">
                          <a
                            href={event?.linkAddress?.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 hover:underline"
                          >
                            {"Join Online"}
                          </a>
                          <p>
                            Key - {event?.linkAddress?.key}
                          </p>
                        </div>
              
                      )}{" "}
              
                      {event?.locationType === locationType.physical && (
                        // Handle physical events by displaying location fields
                        <div className="flex items-center gap-2 md:mt-0 mt-4">
                          <MapPin className="w-4 h-4 md:block hidden"/>
                          <div className="flex md:flex-row flex-col gap-3">
                            {event?.location?.landmark && (
                              <div className="flex items-center gap-2">
                                {/* <span className="font-medium">Landmark:</span> */}
                                <p className="text-gray-700 dark:text-gray-300">
                                  {event.location.landmark}
                                </p>
                              </div>
                            )}
                            {event?.location?.venue && (
                              <div className="flex items-center gap-2">
                                {/* <span className="font-medium">Venue:</span> */}
                                <p className="text-gray-700 dark:text-gray-300">
                                  {event.location.venue}
                                </p>
                              </div>
                            )}
                            {event?.location?.campus && (
                              <div className="flex items-center gap-2">
                                {/* <span className="font-medium">Campus:</span> */}
                                <p className="text-gray-700 dark:text-gray-300">
                                  {event.location.campus}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                      {event?.locationType == locationType.undisclosed && (
                        <p className="text-gray-700  dark:text-gray-300">
                          Location: Undisclosed Venue
                        </p>
                      )}
                    </div>
                  </div>
                  <div>
                    <div className="py-5 border-y mt-5 flex gap-2 items-center w-full">
                      <Avatar>
                        <AvatarImage src={event?.host?.avatar} alt="@shadcn" />
                        <AvatarFallback className="bg-gray-900 text-[#cccccc] dark:bg-gray-300 dark:text-gray-900">
                          {event?.host?.username.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <p className="text-sm dark:text-gray-300">
                        Hosted by {event?.host?.username}
                      </p>
                    </div>
                    <div className="mt-8">
                      <p className="text-sm font-medium dark:text-gray-300">
                        Ticket View
                      </p>
                      <TicketDisplay mobileTicketUrl={event?.mobileticketImage} ticketUrl={event?.ticketImage}/>
                    </div>
                  </div>
                </div>
                <div className="mb-auto">
                  <CheckoutTab event={event} />
                </div>
              </div>
            </div>
          </DefaultWidth>
        </section>
      )}
    </>
  );
};

export default Event;