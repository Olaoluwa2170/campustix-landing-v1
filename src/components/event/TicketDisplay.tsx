type TicketDisplayProps = {
  mobileTicketUrl: string | undefined;
  ticketUrl: string | undefined;
};

const TicketDisplay = ({ mobileTicketUrl, ticketUrl }: TicketDisplayProps) => {
  return (
    <div className="flex items-center justify-center w-full">
      <div
        className="relative w-[450px] h-[600px] bg-no-repeat bg-center bg-cover p-4 lg:hidden mt-2"
        style={{ backgroundImage: `url(${mobileTicketUrl})` }}
      >
        <div className="absolute top-20 space-y-20">
          <div></div>
          <div className="flex gap-4">
            <div className="w-1 bg-white"></div>
            <div className="flex flex-col"></div>
          </div>
        </div>
      </div>

      <div
        className="relative w-[850px] h-[300px] bg-no-repeat mx-auto bg-center bg-contain p-8 lg:block hidden"
        style={{
          backgroundImage: `url(${ticketUrl})`,
        }}
      >
        <div className="absolute left-60 top-14"></div>
        <div className="absolute left-60 bottom-12 flex gap-4">
          <div className="w-1 bg-white"></div>
          <div className="flex flex-col"></div>
        </div>
      </div>
    </div>
  );
};

export default TicketDisplay;
