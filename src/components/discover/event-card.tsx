"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ROUTE_PATHS } from "@/lib/routes";
import { capitalizeFirstChar } from "@/lib/utils";
import { DialogTrigger } from "@radix-ui/react-dialog";
import {
  Calendar,
  Clock,
  Facebook,
  Heart,
  Info,
  Linkedin,
  MapPin,
  Minus,
  Plus,
  Share2,
  Twitter,
  Users
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DateFormatter from "../DateFormatter";
import PriceDrops from "../PriceDrops";
import { Select, SelectTrigger } from "../ui/select";
import { useGetCategories } from "@/lib/react-query/query_mutation";

type Category = { label: string; value: string };

interface TicketOption {
  type: string;
  price: number;
  originalPrice?: number;
  available: boolean;
  badge?: string;
}

export interface EventCardProps {
  eventName: string;
  description: string;
  bgImage: string;
  date: {
    from: string;
    to: string;
  };
  time: {
    from: string;
    to: string;
  };
  location: {
    landmark: string;
    venue: string;
    campus: string;
  };
  locationType: string;
  linkAddress: {
    link: string;
    key: string;
  };
  ticketStats: {
    total: number;
    // available: number;
    // sold: number;
  };
  prices: {
    [key: string]: number;
  };
  ticketOptions: TicketOption[];
  attendeeCount: number;
  category: string;
}

export default function EventCard({ eventData }: { eventData: EventCardProps }) {
  const [isLiked, setIsLiked] = useState(false);
  const { data } = useGetCategories();
  // const [isExpanded, setIsExpanded] = useState(true);
  const [quantity, setQuantity] = useState<number>(1); 
  const navigate = useNavigate();
  
  const prices = Object.entries(eventData?.prices ?? {});

  const [checkoutPrice, setCheckoutPrice] = useState<number | string>(
    prices[0]?.[1]
  );
  const [category, setCategory] = useState<string>(prices[0]?.[0]);

  const handleShare = (platform: string) => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Check out ${eventData.eventName}!`);

    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
    };

    window.open(
      shareUrls[platform as keyof typeof shareUrls],
      "_blank",
      "width=600,height=400"
    );
  };

  

  return (
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl w-full max-w-md mx-auto overflow-hidden shadow-lg">
      <Card className="w-full shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-lg bg-white/80 backdrop-blur-md h-[513px]">
        <CardHeader className="p-0 relative">
          <div className="relative">
            {/* Dark gradient overlay for a glossy effect over the banner */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none" />
            <img
              src={eventData.bgImage || "/placeholder.svg"}
              alt={eventData.eventName}
              width={500}
              height={300}
              className="w-full h-48 object-cover"
            />
            <div className="absolute top-4 left-4 z-20">
              <Badge variant="secondary" className="bg-white/90 text-black">
                {/* {eventData.category} */}
                {data?.find((cat: Category) => cat.value === eventData.category)?.label}
              </Badge>
            </div>
            <div className="absolute top-4 right-4 flex gap-2 z-20">
              <Button
                variant="secondary"
                size="icon"
                className="h-8 w-8 bg-white/90 hover:bg-white"
                onClick={() => setIsLiked(!isLiked)}
              >
                <Heart
                  className={`h-4 w-4 ${isLiked ? "fill-red-500 text-red-500" : "text-gray-600"}`}
                />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="h-8 w-8 bg-white/90 hover:bg-white"
                  >
                    <Share2 className="h-4 w-4 text-gray-600" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleShare("facebook")}>
                    <Facebook className="h-4 w-4 mr-2" />
                    Facebook
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleShare("twitter")}>
                    <Twitter className="h-4 w-4 mr-2" />
                    Twitter
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleShare("linkedin")}>
                    <Linkedin className="h-4 w-4 mr-2" />
                    LinkedIn
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4 relative">
          <div className="space-y-2">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 flex items-center justify-between">
                {eventData.eventName}{" "}
                <HoverCard>
                  <HoverCardTrigger>
                    <Button variant="link" className="p-0">
                      <Info size={16} className="text-blue-600" />
                    </Button>
                  </HoverCardTrigger>
                  <HoverCardContent className="absolute top-0 right-0 z-50">
                    <div className={`space-y-2 transition-all duration-300`}>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-2 text-blue-600 shrink-0" />
                        <DateFormatter
                          dateString={eventData.date.from}
                        /> - <DateFormatter dateString={eventData.date.to} />
                      </div>
                      <div className="flex items-center text-sm text-gray-600 w-full">
                        <Clock className="h-4 w-4 mr-2 text-blue-600 shrink-0" />
                        {eventData.time.from} - {eventData.time.to}
                      </div>
                      <div className="flex items-center text-sm text-gray-600 w-full">
                        <MapPin className="h-4 w-4 mr-2 text-blue-600 shrink-0" />
                        {eventData?.locationType?.toLowerCase() === "venue"
                          ? `${eventData.location.landmark}, ${eventData.location.venue}, ${eventData.location.campus}.`
                          : eventData?.locationType?.toLowerCase() === "link"
                            ? `${eventData.linkAddress.link}`
                            : eventData.locationType}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="h-4 w-4 mr-2 text-blue-600 shrink-0" />
                        {eventData.ticketStats?.total?.toLocaleString() ??
                          0}{" "}
                        attending
                      </div>
                    </div>
                  </HoverCardContent>
                </HoverCard>
              </h3>
              <p
                className={`text-gray-600 text-sm transition-all duration-300 line-clamp-1`}
              >
                {eventData.description ?? "No description available"}
              </p>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-gray-900">Ticket Options</h4>
                {prices.length != 0 && (
                  <Select
                    defaultValue={prices[0][0]}
                    value={category}
                    onValueChange={(e) => {
                      setCategory(e),
                        setCheckoutPrice(
                          prices.find(([cat]) => cat === e)?.[1] || ""
                        );
                    }}
                  >
                    {prices.length > 1 && (
                      <SelectTrigger className="w-fit p-0 h-auto hover:bg-gray-100 text-blue-600 hover:text-blue-700 border-none focus:ring-offset-0 focus:ring-0 bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100">
                        View all
                      </SelectTrigger>
                    )}
                    <PriceDrops prices={prices} />
                  </Select>
                )}
              </div>

              <div
                className={`space-y-2 transition-all duration-300 overflow-hidden`}
              >
                <div
                  className={`p-4 backdrop-blur-md border border-b-indigo-500 border-t-purple-500 border-l-pink-500 border-r-indigo-500 rounded-lg cursor-pointer transition-colors 
                    `}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">
                        {capitalizeFirstChar(category) ?? "Free"}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="font-medium text-md">
                        {checkoutPrice ? `₦${checkoutPrice}.00` : "0.00"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {prices.length > 1 ? (
                <div className="text-center text-sm text-gray-500">
                  +{prices.length - 1} more ticket options
                </div>
              ) : (
                <div className="text-center text-sm text-gray-500">
                  No ticket options available
                </div>
              )}
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0 w-full flex justify-center">
          <Dialog>
            <DialogTrigger>
              <Button
                className="w-fit bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90 border-none"
                onClick={() => {
                  setQuantity(1);
                }}
              >
                Checkout
              </Button>
            </DialogTrigger>
            <DialogContent className="p-0 bg-transparent space-y-0 gap-0 md:max-w-full max-w-[90%]">
              <DialogHeader className="bg-[#292D44] px-4 pt-4">
                <div className="flex flex-col text-white">
                  <div className="flex flex-col gap-3">
                    <h1 className="text-xl font-bold">{eventData.eventName}</h1>
                    <p className="flex items-center gap-2 text-sm font-medium">
                      <MapPin className="h-4 w-4 text-white" />
                      {eventData?.locationType?.toLowerCase() === "venue"
                        ? `${eventData.location.landmark}, ${eventData.location.venue}, ${eventData.location.campus}.`
                        : eventData?.locationType?.toLowerCase() === "link"
                          ? `${eventData.linkAddress.link}`
                          : eventData.locationType}
                    </p>
                  </div>

                  <Separator className="bg-gray-600 mt-3" />

                  <div className="flex justify-between">
                    <div className="space-y-2 py-3">
                      <h1 className="text-xs text-primary-200">Date</h1>
                      <p className="font-medium">
                        <DateFormatter dateString={eventData.date.from} />
                      </p>
                    </div>
                    <Separator
                      orientation="vertical"
                      className="h-full  bg-gray-600"
                    />
                    <div className="space-y-2 py-3">
                      <h1 className="text-xs text-primary-200">Time (WAT)</h1>
                      <p className="font-medium">{eventData.time.from}</p>
                    </div>
                  </div>
                </div>
              </DialogHeader>
              <DialogDescription className="bg-[#F0F1FA] p-4">
                <div className="flex justify-between p-4 bg-white rounded-lg items-center">
                  <div className="flex flex-col  gap-2">
                    <p className="text-sm font-medium">
                      {capitalizeFirstChar(category) ?? "Free"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {checkoutPrice ? `₦${checkoutPrice}.00` : "0.00"}
                    </p>
                  </div>
                  <div className="flex item-center justify-between gap-2">
                    <div
                      className="w-7 h-7 rounded-full border flex items-center justify-center border-black cursor-pointer"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus size={20} />
                    </div>
                    <p className="text-sm font-medium h-7 w-7 flex items-center justify-center">
                      <Input
                        type="number"
                        value={quantity}
                        onChange={(e) => {
                          if (parseInt(e.target.value) > 0)
                            setQuantity(parseInt(e.target.value));
                        }}
                        className="w-7 h-7 text-center border-none outline-none p-0 m-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none focus-visible:ring-0 focus-visible:ring-offset-0"
                      />
                    </p>
                    <div
                      className="w-7 h-7 rounded-full border flex items-center justify-center border-black cursor-pointer"
                      onClick={() => {
                        if (quantity > 1) setQuantity(quantity - 1);
                      }}
                    >
                      <Minus size={20} />
                    </div>
                  </div>
                </div>
              </DialogDescription>
              <DialogFooter>
                <div className="flex justify-between w-full bg-white p-4 items-center">
                  <div className="flex flex-col gap-2">
                    <p className="text-md font-medium">
                      {checkoutPrice
                        ? `₦${(parseFloat(checkoutPrice.toString()) * quantity).toFixed(2)}`
                        : "0.00"}
                    </p>
                    <p className="text-xs">{`x ${quantity} ${quantity > 1 ? "tickets" : "ticket"}`}</p>
                  </div>
                  <Button
                    className=""
                    onClick={() => {
                      navigate(ROUTE_PATHS.CHECKOUT);
                    }}
                  >
                    Continue
                  </Button>
                </div>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardFooter>
      </Card>
    </div>
  );
}
