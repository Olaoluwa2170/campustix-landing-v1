import { useMemo, useState, useEffect } from "react";
import DefaultWidth from "./lib/DefaultWidth";
import {
  useGetCategories,
  useGetEvents,
} from "./lib/react-query/query_mutation";
// import axios from "./api/axios";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Flame, RefreshCcw } from "lucide-react";
import EventCard, { EventCardProps } from "./components/discover/event-card";
import TopEvents from "./components/discover/top-events";
import { Button } from "./components/ui/button";
import { DatePicker } from "./components/ui/date-picker";
import { ScrollArea } from "./components/ui/scroll-area";
import { Skeleton } from "./components/ui/skeleton";
import { UniversitySelect } from "./components/ui/universityselect";
import { useDiscoverySearchStore } from "./state/store";
import { PaginationControls } from "./components/dashboard/pagination";

type Category = { label: string; value: string };

const Discover = () => {
  const { data, isLoading: isCategoriesLoading } = useGetCategories();
  const { name } = useDiscoverySearchStore();
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [campus, setCampus] = useState('');
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [page, setPage] = useState<number>(1);
  const size = 9; // items per page
  const {
    data: events,
    isLoading: isEventsLoading,
    refetch,
    isRefetching,
  } = useGetEvents({category: selectedCategory, name, date: date as unknown as string, campus, page, size});

  // Reset to page 1 whenever the filter changes
  useEffect(() => {
    setPage(1);
  }, [selectedCategory, name, date, campus]);

  // Friendly label for the currently-selected category
  const selectedCategoryLabel = useMemo(() => {
    return (
      (data ?? []).find((cat: Category) => cat.value === selectedCategory)
        ?.label ?? ""
    );
  }, [data, selectedCategory]);

  const currentFilterLabel = selectedCategoryLabel || "All Categories";

  return (
    <>
      <DefaultWidth className="p-5 md:max-w-[80vw] max-w-[100vw] overflow-x-hidden">
        <div className="flex justify-start items-center">

          <div className="flex items-center gap-2 py-2">
            <Flame className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            <p className="text-primary-300 text-sm font-semibold">Top Events</p>
          </div>
        </div>
        <div className="mt-10 relative">
          <img
            src="/purpleblob.png"
            alt=""
            className="absolute -top-10 -left-72 h-auto hidden md:block z-[0]"
          />
          <TopEvents />
          <img
            src="/Arrow.png"
            alt=""
            className="absolute -bottom-12 w-[70px] h-[100px] -left-20 rotate-[60deg] hidden md:block z-[0]"
          />
        </div>

        <div className="mt-5 flex flex-col md:flex-row md:justify-between md:items-center pt-5 gap-4">
          <h1 className="text-2xl font-semibold font-sansation text-gray-900">
            Discover
          </h1>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full md:w-auto">
            <div className="flex gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    className="w-full sm:w-[150px] space-x-2 truncate border-gray-200 justify-between"
                    variant="outline"
                  >
                    {currentFilterLabel} <ChevronDown size={16} />
                  </Button>
                </DropdownMenuTrigger>
                { <DropdownMenuContent>
                  {isCategoriesLoading ? <p className="text-gray-500 text-sm">Loading...</p> : (data ?? []).map((category: Category) => (
                    <DropdownMenuItem
                      key={category.value}
                      onClick={() => setSelectedCategory(category.value)}
                    >
                      {category.label}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>}
              </DropdownMenu>
              <DatePicker
                date={date}
                setDate={setDate}
                className="w-full sm:w-fit gap-2"
              />
            </div>
            <div className="flex gap-2">
              <div className="w-full">
                <UniversitySelect setCampus={setCampus}/>
              </div>
              <Button
                variant="outline"
                className="flex justify-between md:flex-row flex-row-reverse items-center gap-2 truncate md:w-full sm:w-auto border-gray-200 w-fit"
                onClick={() => {
                  refetch();
                }}
                disabled={isRefetching || isEventsLoading}
              >
                <RefreshCcw size={16} />
                <p className="md:block hidden">Refresh</p>
              </Button>
            </div>
          </div>
        </div>
        <div className="relative">
          <img
            src="/orangeblob.png"
            alt=""
            className="absolute -top-16 -right-72 h-auto hidden md:block z-[0]"
          />
          <img
            src="/Circle.png"
            alt=""
            className="absolute top-0 -left-10 w-20 h-20"
          />
          <img
            src="/StipCircle.png"
            alt=""
            className="absolute top-[300px] -left-24 w-20 h-20"
          />
          <img
            src="/Triangle.png"
            alt=""
            className="absolute top-[300px] -right-24 "
          />
          <img src="/orange.png" alt="" className="absolute -right-10 top-10" />
          <img
            src="/purple.png"
            alt=""
            className="absolute bottom-0 -right-24 "
          />
          {Array.isArray(events?.data) && events?.data.length < 1 ? (
            <div className="flex flex-col items-center justify-center h-[75vh] gap-2">
              <img src="/empty.png" alt="" className="w-[400px] h-[400px]" />
              <p className="text-gray-900 text-sm font-semibold">
                No events found
              </p>
              <p className="text-gray-500 text-sm">
                Try refreshing the page or changing your search criteria.
              </p>
              <Button
                variant="outline"
                className="flex items-center gap-2"
                onClick={() => {
                  refetch();
                }}
              >
                <RefreshCcw size={16} /> Refresh
              </Button>
            </div>
          ) : // ) : isEventsLoading || isRefetching ? (
          isEventsLoading ? (
            <Skeleton className="w-full h-[50vh] mt-10" />
          ) : (
            <>
              <ScrollArea className="md:h-[70vh] h-[65vh] mt-10">
                <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {events?.data?.map((event: EventCardProps) => (
                    <EventCard eventData={event} />
                  ))}
                </div>
              </ScrollArea>
              {/* Pagination & info */}
              {events?.page && (
                <div className="flex flex-col md:flex-row md:items-center mt-4 gap-2">
                  <span className="text-sm text-gray-600">
                    Showing {(page - 1) * size + 1}-{Math.min(events.page.total_count ?? 0, page * size)} of {events.page.total_count ?? 0} events
                  </span>
                  <PaginationControls
                    currentPage={page}
                    totalPages={events.page.total_pages ?? 1}
                    onPageChange={(p) => setPage(p)}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </DefaultWidth>
    </>
  );
};

export default Discover;
