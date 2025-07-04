import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useRegisterStore } from "./state/store";

const RequireAuth = () => {
  const auth = useRegisterStore((state) => state.register);
  const location = useLocation();

  return (
    <main>
      {auth?.accessToken ? (
        <Outlet />
      ) : (
        <Navigate to="/login" state={{ from: location }} replace={true} />
      )}
    </main>
  );
};

export default RequireAuth;
