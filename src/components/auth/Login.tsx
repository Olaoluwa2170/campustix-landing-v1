/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "@/api/axios";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ROUTE_PATHS } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { useRegisterStore } from "@/state/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOff, Lock, Mail, Star } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import ClipLoader from "react-spinners/ClipLoader";
import { z } from "zod";
import GoogleButton from "../googleButton";
import { ScrollArea } from "../ui/scroll-area";
import { useToast } from "../ui/use-toast";

const formSchema = z.object({
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(24)
    .regex(
      /^(?=.+[a-z])(?=.*[0-9])/,
      "Password must contain one special character"
    )
    ,
  email: z.string().email(),
});

const LOGIN_URL = "/api/auth/login";

const Login = () => {
  return (
    <div className="animate-zoomOut">
      <div className="flex flex-col md:flex-row min-h-screen h-auto md:h-screen p-0 md:p-5">
        {/* Left Panel */}
        <div className="md:w-[60%] lg:w-[40%] max-w-[90%] mx-auto md:mx-0 md:max-w-none flex flex-col bg-white/90 md:bg-transparent">
          <div className="px-4 md:px-6 flex justify-between items-center mb-2 md:mb-auto pt-6 md:pt-0">
            <Link to={ROUTE_PATHS.HOME}>
              <img
                src="/Campus tix.png"
                alt="logo"
                className="h-12 md:h-16 xl:h-24 object-contain"
              />
            </Link>
            <p className="text-xs md:text-sm">
              Not registered yet?{" "}
              <Link
                to={ROUTE_PATHS.REGISTER}
                className="text-primary-300 underline font-medium"
              >
                Create an account
              </Link>
            </p>
          </div>
          <div className="relative h-[90vh] md:flex-1 md:h-[90%] min-h-[400px] md:min-h-0">
            <ScrollArea className="h-full">
              <div className="max-w-full md:max-w-[80%] w-full mx-auto space-y-5 pb-16 md:pb-12">
                <div className="flex justify-center items-center">
                  <img
                    src="/profile.png"
                    alt="profile"
                    className="w-24 h-24 md:w-32 md:h-32"
                  />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-xl md:text-2xl font-semi-bold">
                    Login to your account
                  </p>
                  <p className="text-xs md:text-sm text-gray-500 font-semibold">
                    Welcome back! Please enter your details
                  </p>
                </div>
                <GoogleButton type="login" />
                <p className="text-xs md:text-sm text-center text-gray-500 font-semibold after:w-[45%] after:h-[1px] after:bg-gray-200 after:block after:mt-2 before:w-[45%] before:h-[1px] before:bg-gray-200 before:block before:mt-2 relative after:absolute after:left-0 after:top-0 after:z-10 after:content-[''] before:absolute before:right-0 before:top-0 before:z-10 before:content-[''] my-8">
                  OR
                </p>
                <SignIn />
              </div>
            </ScrollArea>
          </div>
        </div>
        {/* Right Panel */}
        <div className="hidden md:flex w-0 md:w-[40%] lg:w-[60%] bg-gray-100 justify-start items-end z-10 rounded-lg bg-[url('/LoginHero.jpg')] bg-cover bg-center">
          <div className="p-24">
            <div className="flex gap-2">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="fill-yellow-500 text-yellow-500" size={20} />
              ))}
            </div>

            <p className="text-4xl text-white mt-2 font-sansation font-semibold">
              Welcome Back to Campus Tix
            </p>
            <p className="text-2xl font-medium text-white mt-4">
              Access your tickets, explore upcoming campus events,<br/> and never
              miss a moment,<br/> Log in to get started.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const SignIn = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const setRegister = useRegisterStore((state) => state.setRegister);
  const [passwordType, setPasswordType] = useState("password");
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      email: "",
    },
  });

  const [submitting, setSubmitting] = useState(false);


  const searchParams = new URLSearchParams(window.location.search);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setSubmitting(true);
    try {
      const response = await axios.post(
        LOGIN_URL,
        { ...values },
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      toast({
        title: response.data.message,
        variant: "successful",
      });
      if (response.data) {
        setRegister({
          username: response.data.data.user.username,
          accessToken: response.data.data.access_token,
          email: response.data.data.user.email,
          role: response.data.data.user.role,
        });
      }
      setSubmitting(false);
      if (searchParams.get("create")) {
        navigate("/creator/onboarding");
      } else if (response.data.data.user.role === "HOST") {
        navigate("/dashboard");
      } else {
        navigate("/discover");
      }
    } catch (error: any) {
      setSubmitting(false);
      // console.log(error);
     if (error?.response?.status === 401) {
        return toast({
          variant: "destructive",
          title: "Check Password and Username",
        });
      } else if (error?.response?.status === 500) {
        return toast({
          variant: "destructive",
          title: "Check Network",
        });
      } else {
        return toast({
          variant: "destructive",
          title: "Registration Failed",
        });
      }
    }
  };

  return (
    <section className="w-full">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-5 text-black"
        >
          <div className={`space-y-2 font-montserrat`}>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="">Email *</FormLabel>
                  <FormControl>
                    <div
                      className={cn(
                        "flex gap-2 items-center border border-gray-200 rounded-lg px-2 shadow-sm",
                        {
                          "border-red-500":
                            form.formState.errors.email?.message,
                        }
                      )}
                    >
                      <Mail className="text-gray-500" size={18} />
                      <Input
                        className={cn(
                          "border-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                        )}
                        {...field}
                        placeholder="email@website.com"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="">Password *</FormLabel>
                  <FormControl>
                    <div
                      className={cn(
                        "relative flex gap-2 items-center border border-gray-200 rounded-lg px-2 shadow-sm",
                        {
                          "border-red-500":
                            form.formState.errors.password?.message,
                        }
                      )}
                    >
                      <Lock className="text-gray-500" size={18} />
                      <Input
                        type={passwordType}
                        placeholder="********"
                        className={cn(
                          "border-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:pt-8"
                        )}
                        {...field}
                      />
                      <EyeIcon
                        className={cn(
                          "absolute bottom-2 right-3 text-gray-500",
                          {
                            hidden: passwordType === "text",
                          }
                        )}
                        onClick={() => {
                          setPasswordType("text");
                        }}
                      />
                      <EyeOff
                        className={cn(
                          "absolute bottom-2 right-3 text-gray-500",
                          {
                            hidden: passwordType === "password",
                          }
                        )}
                        onClick={() => {
                          setPasswordType("password");
                        }}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <Button
            type="submit"
            disabled={submitting || !form.formState.isValid}
            className="rounded-lg text-white w-full"
          >
            {submitting ? <ClipLoader size={20} /> : "Login"}
          </Button>
        </form>
      </Form>

      
      <div className="mt-8 pt-8 text-center text-gray-700 text-sm">
        <p className="text-xs">
          &copy; {new Date().getFullYear()} Campus Tix. All rights reserved.
        </p>
      </div>
    </section>
  );
};

export default Login;
