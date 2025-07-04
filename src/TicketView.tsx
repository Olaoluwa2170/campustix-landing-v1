import { useSearchParams } from "react-router-dom";
import EventTicketSkeleton from "./components/skeletons/viewTicket";
import Ticket from "./components/ticket";
import DefaultWidth from "./lib/DefaultWidth";
import { Tticket } from "./lib/index.types";
import { useVerifyTicket } from "./lib/react-query/query_mutation";

const TicketView = () => {
  const [searchParams] = useSearchParams();
  const reference = searchParams.get("reference");
  const { data, isLoading } = useVerifyTicket(reference ?? "");


  if (isLoading) return <EventTicketSkeleton/>;
  return (
    <div>
   
      <DefaultWidth>
        <div className="mt-10 relative">
          {/* <Input type="color" /> */}
          <img
            src={data?.event.bgImage ?? ""}
            alt="background image"
            className="w-full bg-cover bg-center h-[25rem] mx-auto border rounded object-cover"
          />
          <div className="flex lg:flex-row. flex-col items-center lg:justify-between text-white gap-6 pt-6">
            {data.data.map((ticket: Tticket) => {
              return (
                <Ticket eventName={data.event.eventName} date={data.event.date} location={data.event.location} ticket={ticket} time={data.event.time} key={ticket.id} ticketUrl={data.event.ticketImage} mobileTicketUrl={data.event.mobileticketImage}/>
              );
            })}
          </div>
        </div>
      </DefaultWidth>
    </div>
  );
};

export default TicketView;


