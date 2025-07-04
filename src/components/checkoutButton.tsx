import { useCheckout } from "@/lib/react-query/query_mutation";
import { useRegisterStore } from "@/state/store";
import { CircleFadingArrowUp } from "lucide-react";
import ClipLoader from "react-spinners/ClipLoader";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { toast } from "./ui/use-toast";

const CheckoutButton = ({
  checkoutPrice,
  ticketNumber,
  eventId
}: {
  checkoutPrice: number | undefined;
  ticketNumber: number;
  eventId: string;
}) => {
  const checkoutMutate = useCheckout();
  const { email, username } = useRegisterStore((state) => state.register);

  const handleCheckout = async (
    checkoutPrice: number,
    ticketNumber: number,
    eventId: string
  ) => {
      const response = await checkoutMutate.mutateAsync({
        ticketNumber,
        checkoutPrice,
        eventId,
      });

    if (response?.status) {
      toast({
        title: response?.message,
        variant: "successful",
      });

      window.location.href = response.data.authorization_url
    } else {
      toast({
        title: "Failed",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog>
      <DialogTrigger disabled={ticketNumber <= 0} className="w-full">
        <Button
          className="rounded-xl bg-primary-300 text-white shadow-lg w-full hover:bg-purple-600 hover:py-5 hover:transition-all hover:duration-500"
          disabled={ticketNumber === 0}
        >
          Checkout Ticket
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            Purchase - {} ₦{Number(checkoutPrice) * Number(ticketNumber)}
          </DialogTitle>
          <DialogDescription>
            Email: {email} <br />
            {username} you're about to purchase.
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-3">
          {/* <Input
            placeholder="mail@gmail.com"
            type="email"
            // onChange={(e) => setEmail(e.target.value)}
          /> */}
          <DialogFooter>
            <Button
              // type="submit"
              disabled={
                checkoutPrice === undefined ||
                ticketNumber === 0 ||
                checkoutMutate.isPending
              }
              onClick={(e) =>{
                e.preventDefault();
                checkoutPrice !== undefined &&
                handleCheckout(+checkoutPrice, +ticketNumber, eventId);
              }
              }
              className="bg-green-500 text-white p-2 rounded-md hover:bg-green-600 w-full"
            >
              {checkoutMutate.isPending ? (
                <ClipLoader size={20} color="white" />
              ) : (
                <CircleFadingArrowUp />
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CheckoutButton;
