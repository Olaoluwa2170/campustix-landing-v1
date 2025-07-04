import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";
import { useEventStore } from "@/state/store";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Plus, X } from "lucide-react";
import { useState } from "react";

export function TicketPrices() {
  const { toast } = useToast();
  const { ...event } = useEventStore();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [free, setFree] = useState(false);

  const handleChangeTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value.trim();
    setTitle(newTitle);

    if (newTitle === "") {
      toast({
        variant: "destructive",
        title: "title can't be empty",
      });
    } else if (event.prices[newTitle]) {
      toast({
        variant: "destructive",
        title: "Price title already exists",
      });
    }
  };

  const handleSubmit = () => {
    if (!title || !price) {
      toast({
        variant: "destructive",
        title: "Both title and price are required",
      });
      return;
    }

    const updatedPrices = { ...event.prices, [title]: +price };
    event.setPrices(updatedPrices);
    setTitle("");
    setPrice("");
  };

  return (
    <>
      <PricesBadge prices={event.prices} removePrice={event.removePrice} />
      <Dialog>
        <div className="md:space-x-20 flex md:flex-row justify-start items-start flex-col gap-5 md:items-center">
          <DialogTrigger asChild>
            <Button variant="outline" disabled={free}>
              Add Ticket Price Category{" "}
              <span className="ml-2 text-primary-300">
                <Plus />
              </span>
            </Button>
          </DialogTrigger>
          <div>
            <Switch
              onCheckedChange={() => {
                setFree(!free);
                event.clearPrice();
                event.setPrices({free:0});
              }}
            />
            <p className="text-xs font-semibold">My tickets are free</p>
          </div>
        </div>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="dark:text-gray-50">
              Price Categories
            </DialogTitle>
            <DialogDescription>
              Click the add button again to create more categories.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4 dark:text-gray-50">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="title" className="text-right">
                Title
              </Label>
              <Input
                id="title"
                placeholder="Regular"
                className="col-span-3"
                value={title}
                onChange={handleChangeTitle}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="price" className="text-right">
                Price (₦)
              </Label>
              <Input
                id="price"
                placeholder="5000"
                type="number"
                className="col-span-3"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              className="cursor-pointer bg-primary-300 text-semibold"
              onClick={handleSubmit}
            >
              <DialogPrimitive.Close className="h-10 px-4 py-2">
                <p className="text-white">Add Category</p>
              </DialogPrimitive.Close>
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

type PricesBadgeProps = {
  prices: Record<string, number>;
  removePrice: (category: string) => void;
};

const PricesBadge: React.FC<PricesBadgeProps> = ({ prices, removePrice }) => {
  return (
    <div className="grid grid-cols-3 gap-2">
      {prices &&
        Object.entries(prices).map(([category, price], index) => (
          <div
            className={cn(
              "bg-gray-200 dark:bg-gray-700 duration-500 flex justify-around items-center p-1 text-xs font-bold text-gray-700 dark:text-gray-200 rounded-xl w-full text-center ring-primary-250 cursor-pointer hover:ring-offset-2 ring-2"
            )}
            key={index}
          >
            {category} - ₦{price}
            <span
              onClick={() => removePrice(category)}
              className="bg-red-400 dark:bg-red-600 px-1 h-min hover:bg-red-600 dark:hover:bg-red-800 text-white shadow-md rounded-full"
            >
              <X className="w-3" />
            </span>
          </div>
        ))}
    </div>
  );
};
