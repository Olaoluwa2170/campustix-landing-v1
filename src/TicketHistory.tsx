import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CalendarDays, MapPin, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "./components/ui/input";
import { TicketHistory } from "./lib/index.types";
import { useGetTicketHistory } from "./lib/react-query/query_mutation";
import EventPurchaseHistorySkeleton from "./components/skeletons/history";

export default function EventPurchaseHistory() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const {data, isLoading} = useGetTicketHistory()
  const EventHistory = useMemo(()=>{
    return data?.filter((ticket: TicketHistory) => 
      ticket?.event?.eventName.toLowerCase().includes(search.toLowerCase())
    );
  }, [data, search])
  if (isLoading) {
    return <EventPurchaseHistorySkeleton />;
  }
  return (
      <div className="min-h-[90vh] flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <Card className="w-full max-w-4xl. min-h-[70vh] md:max-w-5xl mx-auto">
          <CardHeader className="flex items-center justify-between flex-col md:flex-row gap-5">
            <div>
              <CardTitle className="text-2xl font-bold">
                Your Event Purchase History
              </CardTitle>
              <CardDescription>
                A list of events you've bought tickets for
              </CardDescription>
            </div>
            <div className="relative flex-1. w-fit">
              <Input
                type="text"
                name="search"
                placeholder="Search..."
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10 pr-4 py-2 w-fit rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
          </CardHeader>
          {EventHistory && !isLoading && (
            <CardContent>
              <ScrollArea className="h-[550px] pr-4">
                {!EventHistory.length && (
                  <div className="flex items-center justify-center h-[40vh]">
                    <p className="text-gray-500">You've not bought any tickets yet</p>
                  </div>
                )}
                {EventHistory.map((ticket: TicketHistory) => (
                  <Card
                    key={ticket.id}
                    className="mb-4"
                    // onClick={() => navigate(`/verify-payment?reference=${ticket.reference}`)}
                  >
                    <CardContent className="p-4 hover:bg-inherit/65 duration-500 cursor-pointer">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-semibold">
                            {ticket?.event?.eventName}
                          </h3>
                          <div className="flex items-center mt-2 text-sm text-gray-500">
                            <CalendarDays className="w-4 h-4 mr-2" />
                            {new Date(
                              ticket?.event?.date?.from
                            ).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </div>
                          <div className="flex items-center mt-1 text-sm text-gray-500">
                            <MapPin className="w-4 h-4 mr-2" />
                            {`${ticket?.event?.location?.landmark}, ${ticket?.event?.location?.venue}`}
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div
                            className="flex items-center bg-blue-100 text-blue-800 rounded-full px-3 py-1 hover:scale-105 duration-300"
                            onClick={() =>
                              navigate(
                                `/ticket-view?reference=${ticket.reference}`
                              )
                            }
                          >
                            {/* <Ticket className="w-4 h-4 mr-2" /> */}
                            <span className="text-sm font-medium ">
                              View {ticket.quantity === 1 ? "ticket" : "tickets"}{" "}
                              - {ticket.quantity}{" "}
                            </span>
                          </div>
                          <div
                            onClick={() => {
                              if (ticket.status != "success") {
                                navigate(
                                  `/verify-payment?reference=${ticket.reference}`
                                );
                              }
                            }}
                            className={`flex items-center rounded-full px-3 py-1 ${ticket.status === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800 hover:scale-105 duration-300"}`}
                          >
                            <span className="text-sm font-medium">
                              {ticket.status === "success"
                                ? "Payment Verified"
                                : "Verify Payment"}
                            </span>
                          </div>
                          {/* <div
                            className={`flex items-center justify-center rounded-full px-3 py-1 ${ticket.active ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`}
                          >
                            <span className="text-sm font-medium text-center">
                              {ticket.active ? "Scanned" : "Inactive"}
                            </span>
                          </div> */}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </ScrollArea>
            </CardContent>
          )}
        </Card>
      </div>
  );
}
