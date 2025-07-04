import React from "react";
import axios from "axios";
import { toast } from "./ui/use-toast";
import { useRegisterStore } from "@/state/store";
import { useNavigate } from "react-router-dom";
import { ROUTE_PATHS } from "@/lib/routes";

const Google = () => {
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(window.location.search);
  const setRegister = useRegisterStore((state) => state.setRegister);
  const [loading, setLoading] = React.useState(false);
  React.useEffect(() => {
    const googleCallback = async () => {
      try {
        setLoading(true);
        const response = await axios.get("/api/auth/google/callback", {
          withCredentials: true,
          params: searchParams,
        });
        setRegister({
          username: response.data.user.username,
          accessToken: response.data.access_token,
          email: response.data.user.email,
          role: response.data.user.role,
        });

        setLoading(false);
        console.log(response.data, "user");
        if (response.data.isNewUser) {
          navigate(ROUTE_PATHS.ROLE_SELECTION);
          toast({
            title: "Welcome to campus Tix",
            variant: "successful",
          });
        } else {
          toast({
            title: "Welcome back to Campus Tix",
            variant: "successful",
          });
          navigate(ROUTE_PATHS.DASHBOARD);
        }
      } catch (error) {
        toast({
          title: "Something went wrong",
          variant: "destructive",
        });
        navigate("/login");
      }
    };
    googleCallback();
  }, []);

  return (
    <>
      {loading && (
        <div className="h-screen w-full items-center justify-center flex">
          <div className="animate-loadingTix font-jolly_lodger text-5xl text-white">
            CampusTix
          </div>
        </div>
      )}
    </>
  );
};

export default Google;
