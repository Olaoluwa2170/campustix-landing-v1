import { axiosPrivate } from "@/api/axios";
import { useRegisterStore } from "@/state/store";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const useAxiosPrivate = () => {
  const accessToken = useRegisterStore((state) => state.register.accessToken);
  // const auth = useRegisterStore((state) => state.register);
  const logout = useRegisterStore((state) => state.logOut);
  const navigate = useNavigate();
  useEffect(() => {
    const requestIntersceptor = axiosPrivate.interceptors.request.use(
      (config) => {
        if (!config.headers["Authorization"]) {
          config.headers["Authorization"] = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error),
    );

    const responseIntersceptor = axiosPrivate.interceptors.response.use(
      (res) => res,
      async (error) => {
        const prevRequest = error?.config;
        if (error?.response?.status === 401 && !prevRequest.sent) {
          prevRequest.sent = true;
          logout();
          navigate("/login");
          return axiosPrivate(prevRequest);
        }
        return Promise.reject(error);
      },
    );

    return () => {
      axiosPrivate.interceptors.response.eject(responseIntersceptor);
      axiosPrivate.interceptors.request.eject(requestIntersceptor);
    };
  }, [accessToken, logout, navigate]);

  return axiosPrivate;
};

export default useAxiosPrivate;
