import { Skeleton } from "@/components/ui/skeleton";
import DefaultWidth from "@/lib/DefaultWidth";

export function EventSkeleton() {
  return (
    <section className="mb-8 dark:bg-gray-900">
      <DefaultWidth className="max-w-[95%] md:max-w-[85%] lg:max-w-[71.25rem]">
        <div className="mt-10">
          {/* Skeleton for the event image */}
          <Skeleton className="w-full h-[25rem] mx-auto border rounded object-cover" />
        </div>
        <div className="flex lg:flex-row flex-col justify-between mt-5">
          <div className="lg:w-[65%]">
            {/* Skeleton for the event name */}
            <Skeleton className="h-6 w-[300px] rounded-md mt-10" />

            {/* Skeleton for the date, time, and location */}
            <div className="flex items-center mt-4 space-x-4">
              <Skeleton className="h-4 w-[150px] rounded-md" />
              <Skeleton className="h-4 w-[100px] rounded-md" />
              <Skeleton className="h-4 w-[150px] rounded-md" />
            </div>

            {/* Skeleton for the host section */}
            <div className="py-5 border-y mt-5 flex gap-2 items-center w-full">
              <Skeleton className="h-12 w-12 rounded-full" />{" "}
              {/* Host avatar */}
              <Skeleton className="h-4 w-[200px] rounded-md" />{" "}
              {/* Host name */}
            </div>

            {/* Skeleton for ticket section */}
            <div className="mt-8">
              <Skeleton className="h-4 lg:w-[250px] w-full rounded-md" />{" "}
              {/* Ticket title */}
            </div>
          </div>

          {/* Skeleton for the CheckoutTab */}
          <div className="w-[30%]">
            <Skeleton className="h-[400px] lg:w-full mt-5 w-[95w] rounded-md" />
          </div>
        </div>
      </DefaultWidth>
    </section>
  );
}
