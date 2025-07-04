import { Skeleton } from "@/components/ui/skeleton";
import DefaultWidth from "@/lib/DefaultWidth";

export default function EventTicketSkeleton() {
  return (
    <DefaultWidth>
        <div className="mt-10 relative">
          <Skeleton className="w-full h-[25rem] mx-auto border rounded object-cover" />
          <div className="flex  items-center flex-col lg:justify-between text-white gap-2 pt-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className="h-32 w-64 lg:w-[800px] rounded-lg" />
            ))}
          </div>
        </div>
    </DefaultWidth>
  );
}
