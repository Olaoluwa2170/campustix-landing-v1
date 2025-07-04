import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, CalendarDays, MapPin } from "lucide-react";

export default function EventPurchaseHistorySkeleton() {
  return (
    <div className="min-h-[90vh] flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <Card className="w-full max-w-5xl mx-auto">
        <CardHeader className="flex items-center justify-between flex-row gap-5">
          <div>
            <CardTitle className="text-2xl font-bold">
              <Skeleton className="h-6 w-64" />
            </CardTitle>
            <CardDescription>
              <Skeleton className="h-4 w-48 mt-2" />
            </CardDescription>
          </div>
          <div className="relative flex-1 w-fit">
            <Input
              type="text"
              disabled
              placeholder="Search..."
              className="pl-10 pr-4 py-2 w-fit rounded-md border border-gray-300 bg-gray-200"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[550px] pr-4 space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <Card key={index} className="mb-4">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <Skeleton className="h-5 w-48 mb-2" />
                      <div className="flex items-center mt-2 text-sm text-gray-500">
                        <CalendarDays className="w-4 h-4 mr-2" />
                        <Skeleton className="h-4 w-32" />
                      </div>
                      <div className="flex items-center mt-1 text-sm text-gray-500">
                        <MapPin className="w-4 h-4 mr-2" />
                        <Skeleton className="h-4 w-40" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Skeleton className="h-8 w-32 rounded-full" />
                      <Skeleton className="h-8 w-40 rounded-full" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
