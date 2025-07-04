import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { queryKey } from "@/lib/react-query/query_mutation";
import useAxiosPrivate from "@/components/hooks/useAxiosPrivate";
import { useEventStore } from "@/state/store";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ClipLoader from "react-spinners/ClipLoader";
import { ChevronLeft } from "lucide-react";

const UploadingEvent = () => {
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const navigate = useNavigate();

  const events = useEventStore();
  const axios = useAxiosPrivate();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  useEffect(() => {
    if (events.bgImage == undefined || events.ticketImage == undefined) {
      setDisabled(true);
    } else {
      setDisabled(false);
    }
  }, [events.bgImage, events.ticketImage]);
  const handleOnSubmit = async () => {
    setLoading(true);
    // if (events.prices[1] == null) {
    // }
    try {
      const response = await axios.post(
        "/api/events",
        {
          bgImage: events.bgImage,
          linkAddress: events.linkAddress,
          date: events.date,
          location: events.location,
          ticketImage: events.ticketImage,
          eventName: events.eventName,
          prices: events.prices,
          locationType: events.locationType,
          type: events.eventType,
          time: events.time,
          mobileticketImage: events.mobileTicketImage,
          noTickets: events.noTickets,
        },
        {
          withCredentials: true,
        }
      );
      // console.log(response, "response");
      // if (response.status == 201) {
      queryClient.invalidateQueries({ queryKey: [queryKey.events] });
      setLoading(false);
      toast({
        variant: "successful",
        title: `Successfully added a new event ${response.data.eventName}`,
      });
      // events.clearEvent();
      navigate(`/event/${response.data.id}`);
      events.clearEvent();
      // }
      setLoading(false);
      toast({ title: "Event Created Successfully", variant: "successful" });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      // console.log(error, "error");
      if (error.status == 409) {
        setLoading(false);
        toast({
          variant: "destructive",
          title: "An event with this name already exists",
        });
      }
      if (
        error.config.message == "Network Error" ||
        error.message == "Network Error"
      ) {
        setLoading(false);
        toast({
          variant: "destructive",
          title: "Check your Network Connectivity",
        });
      }
      if (error.status === 409) {
        setLoading(false);
        toast({
          variant: "destructive",
          title: "An event with this name already exists",
        });
      }
      if (error.code == "ERR_BAD_RESPONSE") {
        setLoading(false);
        toast({
          variant: "destructive",
          title: "Please fill all the required fields",
        });
      }
      setLoading(false);
      toast({ title: error.message ?? "try again" });
      console.log(error, "error");
    }
  };
  return (
    <>
      <div className="fixed bottom-0 gap-2 left-0 w-full p-3 h-20 flex justify-between items-center bg-textcolor-1 dark:bg-gray-800 mt-10">
        <Button
          className="flex gap-2"
          variant={"secondary"}
          onClick={() => window.history.back()}
        >
          <ChevronLeft strokeWidth={1.5} strokeOpacity={0.5} />
          Back
        </Button>
        <Button
          onClick={handleOnSubmit}
          disabled={loading || disabled}
          className="px-12 text-white flex-1"
        >
          {loading ? (
            <ClipLoader size={20} color="white" />
          ) : (
            "Let's Get Your Event Started"
          )}
        </Button>
      </div>
    </>
  );
};

export default UploadingEvent;
