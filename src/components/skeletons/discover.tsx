import { Skeleton } from "@/components/ui/skeleton";
import DefaultWidth from "@/lib/DefaultWidth";

export function SkeletonDiscover() {
  return (
    <section className="bg-gray-100 dark:bg-gray-800 pt-[50px] relative min-h-screen w-full">
      <Skeleton className="max-w-[350px] w-full mx-auto lg:max-w-[1200px] h-[40vh] rounded-xl shadow-2xl" />

      <DefaultWidth className="mt-10 flex max-w-[90vw] gap-10">
      <div className="flex-grow p-3">
      <div className="grid md:grid-cols-4 gap-10 md:gap-5">
      {/* Skeleton for the event card */}
      {[...Array(4)].map((_, idx) => (
        <div key={idx} className="border shadow-sm rounded-xl p-3 dark:border-gray-700">
        <Skeleton className="h-[200px] bg-gray-200 dark:bg-gray-700 rounded-t-xl" />{" "}
        {/* Skeleton for the image */}
        <div className="mt-3">
        <Skeleton className="h-6 w-[200px] rounded-md dark:bg-gray-700" />{" "}
        {/* Skeleton for event name */}
        <Skeleton className="h-4 w-[150px] mt-2 rounded-md dark:bg-gray-700" />{" "}
        {/* Skeleton for event description */}
        </div>
        <div className="mt-5">
        <Skeleton className="h-10 w-[180px] rounded-md dark:bg-gray-700" />{" "}
        {/* Skeleton for the button */}
        </div>
        </div>
      ))}
      </div>
      </div>
      </DefaultWidth>
    </section>
  );
}
