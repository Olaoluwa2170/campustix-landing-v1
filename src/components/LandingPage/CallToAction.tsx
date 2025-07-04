import DefaultWidth from "@/lib/DefaultWidth";
import { types_events } from "@/lib/shared-constants";
import { useNavigate } from "react-router-dom";
import { useEventStore } from "@/state/store";

const CallToAction = () => {
  return (
    <section className="dark:bg-gray-900 text-white">
      <DefaultWidth>
        <div className="flex justify-between overflow-hidden py-14 md:h-screen">
          <div className="flex h-full md:items-center">
            <p className="mt-32 items-start text-3xl lg:text-7xl font-extrabold pl-0 lg:pl-12 text-primary-300 md:mt-0 md:text-5xl">
              Host Your
            </p>
          </div>
          <div className="customscroll h-[30rem] overflow-auto md:h-auto">
            <ActionText />
          </div>
        </div>
      </DefaultWidth>
    </section>
  );
};

export default CallToAction;

const ActionText = () => {
  const setEventType = useEventStore((state) => state.setEventType);
  const navigate = useNavigate();
  return (
    <>
      <div className="mr-2 grid gap-2 md:grid-cols-2 md:gap-10">
        {types_events.map((event) => {
          return (
            <div
              key={event.text}
              onClick={() => {
                setEventType(event.text);
                navigate("/creator/onboarding");
              }}
              className="rounded-xl bg-primary-100 dark:bg-primary-700 md:h-[15rem] cursor-pointer"
              style={{
                backgroundImage: `url(${event.img})`,
                backgroundPosition: "center",
                backgroundSize: "cover",
              }}
            >
              <p className="flex h-full items-end p-5 font-bold text-white drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)] dark:text-gray-300">
                {event.text}
              </p>
            </div>
          );
        })}
      </div>
    </>
  );
};
