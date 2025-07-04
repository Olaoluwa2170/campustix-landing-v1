import { EventCreator } from "@/lib/index.types";
import { Minus, Plus } from "lucide-react";
import React from "react";
import CheckoutButton from "./checkoutButton";
import PriceDrops from "./PriceDrops";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectTrigger, SelectValue } from "./ui/select";

const CheckoutTab = ({ event }: { event: EventCreator | undefined }) => {
  const [ticketNumber, setTicketNumber] = React.useState(1);
  const prices = Object.entries(event?.prices ?? {});
  const [checkoutPrice, setCheckoutPrice] = React.useState(prices[0]?.[1]);
  const [category, setCategory] = React.useState(prices[0]?.[0]);

  return (
    <>
      <div className="flex justify-between">
        <div className="border mt-5 flex-grow-0 shadow-primary-250 shadow-xl rounded-lg max-w-[400px]">
          <div className="p-5 flex items-center flex-col">
            <div className="">
              <div className="flex gap-1">
                <div className="text-lg text-[#222222] mr-auto. flex gap-1 items-center border w-fit px-2 rounded">
                  <p className="font-semibold text-gray-700 dark:text-gray-400">
                    {event?.ticketCalc}
                  </p>{" "}
                  <span className="text-sm dark:text-white">Tickets</span>
                </div>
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
                    <SelectTrigger className="w-fit focus-visible:ring-0 focus-visible:ring-offset-0">
                      <SelectValue placeholder="Select Price" />
                    </SelectTrigger>
                    <PriceDrops prices={prices} />
                  </Select>
                )}
              </div>
              <div className="flex gap-2 items-center mt-5">
                <div
                  className="p-3 rounded-full bg-primary-100 dark:bg-transparent h-fit w-fit cursor-pointer"
                  onClick={() => {
                    if (ticketNumber < (event?.ticketCalc ?? 0))
                      setTicketNumber((prev) => {
                        return prev + 1;
                      });
                  }}
                >
                  <Plus className="text-black dark:text-white" />
                </div>
                <div>
                  <div className="border flex place-content-center w-[200px] rounded-lg dark:border-gray-600">
                    <Input
                      value={ticketNumber}
                      disabled
                      className="w-[50px] border-none bg-white dark:bg-gray-800 dark:text-white"
                    />
                  </div>
                </div>
                <div
                  className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 w-fit cursor-pointer"
                  onClick={() => {
                    if (ticketNumber != 0)
                      setTicketNumber((prev) => {
                        return prev - 1;
                      });
                  }}
                >
                  <Minus className="text-black dark:text-white" />
                </div>
              </div>
              <div className="mt-5">
                {prices.length != 0 && (
                  <CheckoutButton
                    ticketNumber={ticketNumber}
                    checkoutPrice={+checkoutPrice}
                    eventId={event?.id?.toString() || ""}
                  />
                )}

                {prices.length == 0 && (
                  <Button className="w-full">Checkout Free Tickets</Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CheckoutTab;
