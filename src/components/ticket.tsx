import { toast } from "@/components/ui/use-toast";
import { Tticket } from "@/lib/index.types";
import { formatTimeShort } from "@/lib/utils";
import { useToPng } from "@hugocxl/react-to-image";
import { Download } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "./ui/button";

type TicketProps = {
  eventName: string;
  time: object | { from: string; to: string };
  date: object | { from: string; to: string };
  location: { campus: string; landmark: string; venue: string };
  ticket: Tticket;
  ticketUrl: string;
  mobileTicketUrl?: string;
};

const Ticket = ({
  eventName,
  time,
  location,
  date,
  ticket,
  ticketUrl,
  mobileTicketUrl,
}: TicketProps) => {
  const [, convert, ref] = useToPng<HTMLDivElement>({
    quality: 0.8,
    fontEmbedCSS:
      // "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&display=swap",
      'https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap',
    onSuccess: (data) => {
      const link = document.createElement("a");
      link.download = "ticket.jpeg";
      link.href = data;
      link.click();
      toast({ title: "Downloaded" });
    },
    onLoading() {
      toast({ title: "Please wait..." });
    },
  });

  return (
    <div>
      <Button onClick={convert} className="flex items-center gap-2">
        <span>Download</span> <Download />
      </Button>
      <div ref={ref}>
        <div
          className="relative min-w-[350px] h-[600px] bg-no-repeat bg-center bg-cover p-4 lg:hidden mt-2"
          style={{ backgroundImage: `url(${mobileTicketUrl})` }}
        >
          <div className="absolute top-20 space-y-20">
            <div>
              <p className="text-3xl font-bold text-white">{eventName}</p>
              <p>
                {ticket.type} : {ticket.price}
              </p>
            </div>
            <div className="flex gap-4">
              {time && typeof time === "object" && "from" in time && (
                <div className="mt-auto">
                  <p className="text-3xl font-bold text-white flex flex-col">
                    <span>{time.from}</span>
                    <span className="text-xs">
                      {"from" in date ? formatTimeShort(date.from) : ""} -{" "}
                      {"to" in date ? formatTimeShort(date.to) : ""}
                    </span>
                  </p>
                </div>
              )}
              <div className="w-1 bg-white"></div>
              <div className="flex flex-col">
                <p>{location.campus}</p>
                <p>{location.landmark}</p>
                <p>{location.venue}</p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-2 w-full flex justify-center left-0 gap-4 items-center flex-col">
            <QRCodeSVG value={ticket.id} className="" />
            <p className="text-black font-semibold">Code: {ticket.id}</p>
          </div>
        </div>
        <div
          className="relative w-[850px] h-[300px] bg-no-repeat mx-auto bg-center bg-contain p-8 lg:block hidden"
          style={{
            // backgroundImage: `url(${"/ticket-bg.png"})`,
            backgroundImage: `url(${ticketUrl})`,
          }}
        >
          <div className="absolute left-60 top-14">
            <p className="text-3xl font-bold text-white">{eventName}</p>
            <p>
              {ticket.type} : {ticket.price}
            </p>
          </div>
          <div className="absolute left-60 bottom-12 flex gap-4">
            {time && typeof time === "object" && "from" in time && (
              <div className="mt-auto">
                <p className="text-3xl font-bold text-white flex flex-col">
                  <span>{time.from}</span>
                  <span className="text-xs">
                    {"from" in date ? formatTimeShort(date.from) : ""} -{" "}
                    {"to" in date ? formatTimeShort(date.to) : ""}
                  </span>
                </p>
              </div>
            )}
            <div className="w-1 bg-white"></div>
            <div className="flex flex-col">
              <p>{location.campus}</p>
              <p>{location.landmark}</p>
              <p>{location.venue}</p>
            </div>
          </div>
          <div className="absolute left-0 -translate-x-1/2. top-20 w-[190px] sm:w-[200px] pl-8">
            <div
              className={`flex items-center justify-center rounded-full px-3 py-1 -translate-x-4 text-black`}
            >
              <span className="text-sm font-medium text-center">
                {/* {ticket.active ? "Scanned" : "Not Scanned"} */}
              </span>
            </div>
            <p className="absolute right-4 text-black font-semibold h-full flex items-center">
              ({ticket.index})
            </p>
            <QRCodeSVG value={ticket.id} />
            <div className="rotate-90 -top-16 left-2 absolute origin-bottom-left">
              <p className="text-black font-semibold">{ticket.id}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ticket;
