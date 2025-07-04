/* eslint-disable react-hooks/exhaustive-deps */
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import {
  Copy,
  ListFilter,
  MapPin,
  MoreVertical,
  Package,
  Search,
  ShoppingCart,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { useEffect, useMemo, useState } from "react";
import Cookies from "js-cookie";
import ClipLoader from "react-spinners/ClipLoader";
import Eventtypebadges from "./components/badges/eventtypebadges";
import { PaginationControls } from "./components/dashboard/pagination";
import { CheckoutDialog } from "./components/dashboard/withdrawPop";
import useAxiosPrivate from "./components/hooks/useAxiosPrivate";
import { ScrollArea, ScrollBar } from "./components/ui/scroll-area";
import { Skeleton } from "./components/ui/skeleton";
import { toast } from "./components/ui/use-toast";
import {
  queryKey,
  useGetEventsByCreator,
  useGetProfile,
} from "./lib/react-query/query_mutation";
import { useGetEventsByIdCreator } from "./lib/react-query/request";
import {
  cn,
  DateTimeString,
  formatNumber,
  formatTime,
  formatTimeShort,
  locationType,
} from "./lib/utils";
import VerifyTicketHost from "./VerifyTicketHost";
import { SetPinDialog } from "./components/dashboard/setPin";

const Dashboard = () => {
  const queryClient = useQueryClient();
  
  const { data, isLoading, error } = useGetEventsByCreator();
  const { data: profile, isLoading: isProfileLoading } = useGetProfile();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [eventId, setEventid] = useState<any>();
  const [isPending, setPending] = useState(false);
  const [ticketSearch, setTicketSearch] = useState("");
  const [isOpenPin, setIsOpenPin] = useState(false);
  const axiosPrivate = useAxiosPrivate();
  const [eventStatus, setEventStatus] = useState("");
  const [eventSearch, setEventSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);


  useEffect(()=>{
    if (!isProfileLoading) {
      if (!profile?.isPinSet) {
        setIsOpenPin(true);
      }
    }
  },[isProfileLoading, profile?.isPinSet])

  useEffect(() => {
    const eventId = Cookies.get("eventId");
    if (data) {
      if (eventId) {
        setEventid(eventId);
      }
      // If eventId is not in cookies, set the first event id from data
      setEventid(data?.events[0]?.id);
      Cookies.set("eventId", data?.events[0]?.id ?? "");
    }
  }, [data]);

  const { data: eventData, isLoading: isEventLoading } =
    useGetEventsByIdCreator(eventId);


  // back line 197

  const navigate = useNavigate();

  const handleDelete = async (id: string) => {
    setPending(true);
    await axiosPrivate.delete(`/api/events/${id}`);
    queryClient.invalidateQueries({
      queryKey: [queryKey.events],
    });
    queryClient.invalidateQueries({
      queryKey: [queryKey.eventsIdCreator, id],
    });
    // setEventid("");
    setEventid(data?.events[0]?.id);
    Cookies.set("eventId", data?.events[0]?.id ?? "");
    setPending(false);
  };

  const eventFiltered = useMemo(() => {
    if (!data) return { events: [] };
    if (!eventSearch && eventStatus === "") return data;
    return {
      ...data,
      events: data.events.filter((event) => {
        return (
          event.eventName?.toLowerCase().includes(eventSearch.toLowerCase()) &&
          (eventStatus === "" || event.status === eventStatus)
        );
      }),
    };
  }, [data, eventSearch, eventStatus]);

  const eventDataFiltered = useMemo(() => {
    if (!eventData) return { tickets: [] };
    if (!ticketSearch) return eventData;
    return {
      ...eventData,
      tickets: eventData.tickets.filter((ticket) =>
        ticket.reference.toLowerCase().includes(ticketSearch.toLowerCase())
      ),
    };
  }, [eventData, ticketSearch]);

  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);

  const paginatedTickets = useMemo(() => {
    if (!eventData) return [];

    const filteredTickets = !ticketSearch
      ? eventData.tickets
      : eventData.tickets.filter((ticket) =>
          ticket.reference.toLowerCase().includes(ticketSearch.toLowerCase())
        );

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    return filteredTickets.slice(start, end);
  }, [eventData, ticketSearch, currentPage]);

  const totalPages = Math.ceil(
    (eventDataFiltered?.tickets?.length || 0) / itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [ticketSearch]);

  const [currentPageEvent, setCurrentPageEvent] = useState(1);
  const rowsPerPage = 5;

  const paginatedEvents = useMemo(() => {
    const start = (currentPageEvent - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    return eventFiltered?.events?.slice(start, end) || [];
  }, [eventFiltered, currentPageEvent, rowsPerPage]);

  const totalPagesEvent = Math.ceil(
    (eventFiltered?.events?.length || 0) / rowsPerPage
  );

  if (isProfileLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[80vh]">
        <Skeleton className="h-full w-full" />
      </div>
    );
  }

  return (
    <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 lg:grid-cols-5 xl:grid-cols-5">
      <SetPinDialog
        open={isOpenPin}
        setOpen={setIsOpenPin}/>

      <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-3">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3">
          <Card
            className="sm:col-span-3 flex flex-col "
            x-chunk="dashboard-05-chunk-0"
          >
            <CardHeader className="pb-3">
              <CardTitle className="text-center sm:text-left">
                Your Events
              </CardTitle>
              <CardDescription className="max-w-lg text-center sm:text-left leading-relaxed">
                Introducing Our Dynamic Events Dashboard for Seamless Management
                and Insightful Analysis.
              </CardDescription>
            </CardHeader>
            <CardFooter className="flex flex-col sm:items-start items-center justify-center gap-2 w-full">
              <Button
                onClick={() => {
                  navigate("/creator/onboarding");
                }}
                variant={"main"}
              >
                Create New Event
              </Button>
            </CardFooter>
          </Card>

          <Card x-chunk="dashboard-05-chunk-1">
            {!data ? (
              <div className="flex items-center justify-center h-full min-h-[20vh]">
                <Skeleton className="h-full w-full" />
              </div>
            ) : (
              <>
                <CardHeader className="pb-2 items-center flex flex-col justify-center gap-2">
                  <CardDescription>Total Amount Made</CardDescription>
                  <CardTitle className="text-4xl">
                    ₦{formatNumber(data.totalAmountMade ?? 0)}
                  </CardTitle>
                  <div className="text-xs text-muted-foreground">
                    {data?.totalEvents} Events Created
                  </div>
                </CardHeader>
              </>
            )}
          </Card>

          <Card x-chunk="dashboard-05-chunk-1">
            {!data ? (
              <div className="flex items-center justify-center h-full min-h-[20vh]">
                <Skeleton className="h-full w-full" />
              </div>
            ) : (
              <>
                <CardHeader className="pb-2 items-center flex flex-col justify-center gap-2">
                  <CardDescription>
                    {!eventData
                      ? "Create An Event"
                      : `Total Made ${eventData?.eventName}`}
                  </CardDescription>
                  <CardTitle className="text-4xl">
                    ₦{formatNumber(eventData?.amountMade ?? 0)}
                  </CardTitle>
                </CardHeader>
              </>
            )}
          </Card>
          <Card x-chunk="dashboard-05-chunk-2">
            {isProfileLoading ? (
              <div className="flex items-center justify-center h-full min-h-[20vh]">
                <Skeleton className="h-full w-full" />
              </div>
            ) : (
              <>
                <CardHeader className="pb-2 items-center flex flex-col justify-center gap-2">
                  {/* <CardDescription>Overview</CardDescription> */}
                  <CardDescription>Wallet Balance</CardDescription>
                  <CardTitle className="text-4xl">
                    {" "}
                    ₦{formatNumber(profile?.walletBalance ?? 0)}
                  </CardTitle>
                </CardHeader>

                <CardFooter className="flex flex-col items-center justify-center gap-2">
                  {/* <Progress value={12} aria-label="12% increase" /> */}
                  <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <ShoppingCart className="h-4 w-4" />
                        Checkout
                      </Button>
                    </DialogTrigger>
                    <CheckoutDialog
                      balance={`₦ ${profile?.walletBalance}`}
                      isOpen={isOpen}
                      setIsOpen={setIsOpen}
                    />
                  </Dialog>
                </CardFooter>
              </>
            )}
          </Card>
        </div>
        <Tabs defaultValue="week">
          <div className="flex items-center">
            <div className="relative ml-auto. flex-1 md:grow-0">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[336px]"
                value={eventSearch}
                onChange={(e) => setEventSearch(e.target.value)}
              />
            </div>
            <div className="ml-auto flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 gap-1 text-sm"
                  >
                    <ListFilter className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only">Filter</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuCheckboxItem
                    about="active"
                    checked={eventStatus === "active"}
                    onCheckedChange={() => {
                      setEventStatus(
                        eventStatus === "active" ? "all" : "active"
                      );
                    }}
                  >
                    Active
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuCheckboxItem
                    about="pending"
                    checked={eventStatus === "pending"}
                    onCheckedChange={() => {
                      setEventStatus(
                        eventStatus === "pending" ? "all" : "pending"
                      );
                    }}
                  >
                    Pending
                  </DropdownMenuCheckboxItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <TabsContent value="week">
            <Card x-chunk="dashboard-05-chunk-3">
              <CardHeader className="px-7">
                <CardTitle>Events Created</CardTitle>
                <CardDescription>Events from your store.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead className="hidden sm:table-cell">
                        Type
                      </TableHead>
                      <TableHead className="hidden sm:table-cell">
                        Status
                      </TableHead>
                      <TableHead className="hidden md:table-cell">
                        Date
                      </TableHead>
                      <TableHead className="text-right">
                        Tix Left/Sold
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoading && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center">
                          <Skeleton className="h-full w-full" />
                        </TableCell>
                      </TableRow>
                    )}
                    {error && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center">
                          Error fetching data
                        </TableCell>
                      </TableRow>
                    )}
                    {!isLoading &&
                      paginatedEvents?.map((event) => (
                        <TableRow
                          className={cn("bg-accent cursor-pointer", {
                            "bg-gray-100/50": eventId === event.id,
                          })}
                          key={event.id}
                          onClick={() => {
                            Cookies.set("eventId", event.id);
                            setEventid(event.id);
                            setTicketSearch("");
                          }}
                        >
                          <TableCell>
                            <div className="font-medium">{event.eventName}</div>
                            <div className="hidden text-sm text-muted-foreground md:inline">
                              {event.location.campus}
                            </div>
                          </TableCell>
                          <TableCell className="hidden sm:table-cell">
                            {event.type}
                          </TableCell>
                          <TableCell className="hidden sm:table-cell">
                            <Badge className="text-xs" variant="secondary">
                              {event.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            {formatTime(event.createdAt)}
                          </TableCell>
                          <TableCell className="text-right">
                            {event?.ticketCalc ?? 0} - {event.ticketsPurchased}
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
                <div className="flex justify-end">
                  <PaginationControls
                    currentPage={currentPageEvent}
                    totalPages={totalPagesEvent}
                    onPageChange={(page) => setCurrentPageEvent(page)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      <div className="lg:col-span-2">
        {isEventLoading ||
          (isLoading && (
            <Card className="overflow-hidden" x-chunk="dashboard-05-chunk-4">
              {/* <InLoader/> */}
              <Skeleton className="h-[50vh] w-full" />
            </Card>
          ))}
        {!data && !isLoading && (
          <Card className="overflow-hidden" x-chunk="dashboard-05-chunk-4">
            {/* <InLoader/> */}
            <CardHeader className="h-[50vh] w-full items-center flex flex-col justify-center">
              <CardTitle className="text-lg">No Event Created</CardTitle>
              <Button
                onClick={() => {
                  navigate("/creator/onboarding");
                }}
                variant={"main"}
              >
                Create New Event
              </Button>
            </CardHeader>
          </Card>
        )}

        {!eventData && data && !isLoading && (
          <Card className="overflow-hidden" x-chunk="dashboard-05-chunk-4">
            {/* <InLoader/> */}
            <CardHeader className="h-[50vh] w-full items-center flex flex-col justify-center">
              <CardTitle className="text-lg">
                Select an Event to View Tickets
              </CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Select an event to view tickets and details.
              </CardDescription>
            </CardHeader>
          </Card>
        )}

        {!isEventLoading && data && eventData && (
          <Card className="overflow-hidden" x-chunk="dashboard-05-chunk-4">
            <CardHeader className="flex flex-row items-start bg-muted/50">
              <div className="grid gap-1">
                <CardTitle className="group flex items-center gap-2 text-lg">
                  {eventData.eventName}
                </CardTitle>
                <CardDescription>
                  {Eventtypebadges({ type: eventData.type })}
                </CardDescription>
                <CardDescription>
                  Total Tickets Created : {eventData.noTickets}
                </CardDescription>
                <CardDescription>
                  Total Tickets Sold : {eventData.ticketsPurchased}
                </CardDescription>
                <CardDescription>
                  {formatTime(eventData.createdAt)}
                </CardDescription>
              </div>
              <div className="ml-auto flex items-center gap-1">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="icon" variant="outline" className="h-8 w-8">
                      <MoreVertical className="h-3.5 w-3.5" />
                      <span className="sr-only">More</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Edit</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => handleDelete(eventData.id)}
                    >
                      {isPending ? (
                        <ClipLoader size={20} color="black" />
                      ) : (
                        "Trash"
                      )}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardHeader>
            <CardContent className="p-6 text-sm">
              <Separator className="my-4" />
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-3 col-span-2">
                  <div className="font-semibold">Event Information</div>
                  <address className="grid gap-1 not-italic text-muted-foreground">
                    {eventData.locationType == locationType.physical && (
                      <span className="flex items-center gap-2">
                        <MapPin size={16} />
                        {eventData.location.campus} -{" "}
                        {eventData.location.landmark} -{" "}
                        {eventData.location.venue}
                      </span>
                    )}
                    {eventData.locationType == locationType.online && (
                      <span className="flex items-center gap-2">
                        <Package size={16} />
                        <a>{eventData.linkAddress.link}</a>
                        Key - {eventData.linkAddress?.key}
                      </span>
                    )}

                    <span>Sold - {eventData.ticketsPurchased}</span>
                    <span>
                      Event Duration - {DateTimeString(eventData.date)}
                    </span>
                    <span className="mt-2 dark:text-gray-400 text-gray-500">
                      Created At {formatTimeShort(eventData.createdAt)}
                    </span>
                  </address>
                </div>
                {/* <div className="grid auto-rows-max gap-3">
                      <div className="font-semibold">Billing Information</div>
                      <div className="text-muted-foreground">
                        Same as shipping address
                      </div>
                    </div> */}
              </div>

              <Separator className="my-4" />
              <div className="grid gap-3">
                <div>
                  <div className="font-semibold">Tickets Information</div>
                </div>
                <div className="flex justify-between items-center mb-4 gap-2">
                  <div className="flex items-center w-full">
                    <Input
                      type="search"
                      placeholder="Search tickets..."
                      className="w-full rounded-lg bg-background pl-8 "
                      onChange={(e) => setTicketSearch(e.target.value)}
                    />
                    {/* <Button className="ml-2">Search</Button> */}
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        className="bg-green-500 text-white hover:bg-green-400"
                        variant={"main"}
                      >
                        Verify
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Verify Ticket Host</DialogTitle>
                        <DialogDescription>
                          Scan your users ticket here.
                        </DialogDescription>
                      </DialogHeader>
                      <VerifyTicketHost />
                    </DialogContent>
                  </Dialog>
                </div>
                <ScrollArea className="h-[50vh]">
                  <Card>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="hidden md:table-cell">
                            Ticket ID
                          </TableHead>
                          <TableHead className="hidden md:table-cell">
                            Payed
                          </TableHead>
                          <TableHead className="hidden md:table-cell">
                            Scanned
                          </TableHead>
                          {/* <TableHead className="hidden md:table-cell">
                            Tickets Bought
                          </TableHead> */}
                          <TableHead className="hidden md:table-cell">
                            Price
                          </TableHead>
                          <TableHead className="md:hidden table-cell">
                            Ticket
                          </TableHead>
                          <TableHead className="md:hidden table-cell text-right">
                            Payed/Cleared
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {Number(eventData.prices.free) !== 0 &&
                          paginatedTickets.map((ticket) => (
                            <TableRow key={ticket.id}>
                              <TableCell className="md:hidden">
                                <div>
                                  <div className="font-medium flex gap-1 items-center">
                                    <span>{ticket.id}</span>{" "}
                                    <Copy
                                      size={16}
                                      onClick={() => {
                                        navigator.clipboard
                                          .writeText(ticket.id)
                                          .then(() =>
                                            toast({
                                              title: "Copied",
                                              variant: "successful",
                                            })
                                          );
                                      }}
                                    />
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    {ticket.index} of {ticket.quantity}
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell className="md:hidden text-right">
                                <div className="px-4">
                                  <div className="font-medium">
                                    {ticket.status === "success"
                                      ? "Payed"
                                      : "Not Payed"}
                                  </div>
                                  <Badge
                                    variant="secondary"
                                    className={cn("text-xs", {
                                      "bg-green-200 dark:bg-green-500":
                                        ticket.active,
                                      "bg-red-200 dark:bg-red-500":
                                        !ticket.active,
                                    })}
                                  >
                                    {ticket.active ? "Yes" : "No"}
                                  </Badge>
                                </div>
                              </TableCell>
                              <TableCell className="hidden md:table-cell">
                                <div className="font-medium flex gap-2 items-center">
                                  <span>{ticket.id}</span>{" "}
                                  <Copy
                                    size={16}
                                    className="cursor-pointer"
                                    onClick={() => {
                                      navigator.clipboard
                                        .writeText(ticket.id)
                                        .then(() =>
                                          toast({
                                            title: "Copied",
                                            variant: "successful",
                                          })
                                        );
                                    }}
                                  />
                                </div>
                              </TableCell>
                              <TableCell className="hidden md:table-cell">
                                <Badge variant="secondary" className="text-xs">
                                  {ticket.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="md:flex justify-center hidden">
                                <Badge
                                  variant="secondary"
                                  className={cn("text-xs", {
                                    "bg-green-200 dark:bg-green-500":
                                      ticket.active,
                                    "bg-red-200 dark:bg-red-500":
                                      !ticket.active,
                                  })}
                                >
                                  {ticket.active ? "Yes" : "No"}
                                </Badge>
                              </TableCell>
                              {/* <TableCell className="text-center md:table-cell hidden">
                                {ticket.quantity}
                              </TableCell> */}
                              <TableCell className="hidden md:table-cell">
                                {ticket.price}
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </Card>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              </div>
            </CardContent>
            <CardFooter className="flex flex-row items-center border-t bg-muted/50 px-6 py-3">
              {eventDataFiltered?.tickets?.length > 0 && (
                <div className="text-xs text-muted-foreground">
                  Updated{" "}
                  <time
                    dateTime={`${eventDataFiltered?.tickets[0]?.updatedAt}`}
                  >
                    {formatTimeShort(eventDataFiltered?.tickets[0]?.updatedAt)}
                  </time>
                </div>
              )}
              <PaginationControls
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page) => setCurrentPage(page)}
              />
            </CardFooter>
          </Card>
        )}
      </div>
    </main>
  );
};

export default Dashboard;
