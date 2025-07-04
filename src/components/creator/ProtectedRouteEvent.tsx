import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useEventStore } from "@/state/store";

const ProtectedRouteEvent = () => {
  const event = useEventStore();
  const location = useLocation();
  return (
    <main>
      {event.eventName && event.eventType ? (
        <Outlet />
      ) : location.pathname === "/creator/onboarding/upload" &&
        !event.noTickets ? (
        <Navigate to={"/creator/onboarding/create-event"} />
      ) : (
        <Navigate to={"/creator/onboarding"} />
      )}
    </main>
  );
};

export default ProtectedRouteEvent;
