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
import { ChevronDown, CircleUserRound, EyeIcon, EyeOff, Info, Lock, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import ClipLoader from "react-spinners/ClipLoader";
import { z } from "zod";
import GoogleButton from "../googleButton";
import { Checkbox } from "../ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { ScrollArea } from "../ui/scroll-area";
import { ToastAction } from "../ui/toast";
import { useToast } from "../ui/use-toast";

const formSchema = z.object({
  username: z.string().min(2).max(50),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(24)
    .regex(
      /^(?=.+[a-z])(?=.*[0-9])/,
      "Password must contain one special character"
    ),
  email: z.string().email(),
  role: z.string({
    required_error: "Please select a type",
  }),
});

const REGISTER_URL = "/api/auth/signup";

const Register = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const el = scrollRef.current;
      if (!el) return;
      setShowScrollIndicator(
        el.scrollTop + el.clientHeight < el.scrollHeight - 8
      );
    };
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", handleScroll);
      handleScroll();
    }
    return () => {
      if (el) el.removeEventListener("scroll", handleScroll);
    };
  }, []);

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
              Already have an account?{" "}
              <Link
                to={ROUTE_PATHS.LOGIN}
                className="text-primary-300 underline font-medium"
              >
                Login
              </Link>
            </p>
          </div>
          <div className="relative h-[90vh] md:flex-1 md:h-[90%] min-h-[400px] md:min-h-0">
            <ScrollArea className="h-full" ref={scrollRef}>
              <div className="max-w-full md:max-w-[80%] w-full mx-auto space-y-5 pb-16 md:pb-12">
                <div className="flex justify-center items-center">
                  <img src="/profile.png" alt="profile" className="w-24 h-24 md:w-32 md:h-32" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-xl md:text-2xl font-semi-bold">Create an account</p>
                  <p className="text-xs md:text-sm text-gray-500 font-semibold">
                    Please enter your details to get started
                  </p>
                </div>
                <GoogleButton />
                <p className="text-xs md:text-sm text-center text-gray-500 font-semibold after:w-[45%] after:h-[1px] after:bg-gray-200 after:block after:mt-2 before:w-[45%] before:h-[1px] before:bg-gray-200 before:block before:mt-2 relative after:absolute after:left-0 after:top-0 after:z-10 after:content-[''] before:absolute before:right-0 before:top-0 before:z-10 before:content-[''] my-8">
                  OR
                </p>
                <SignUp />
              </div>
            </ScrollArea>
            {/* Gradient fade and arrow indicator */}
            {showScrollIndicator && (
              <>
                <div className="pointer-events-none absolute bottom-0 left-0 w-full h-10 md:h-12 bg-gradient-to-t from-white via-white/80 to-transparent z-10" />
                <div className="absolute bottom-1 md:bottom-2 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
                  <ChevronDown
                    className="animate-bounce text-primary-300 opacity-80"
                    size={22}
                  />
                </div>
              </>
            )}
          </div>
        </div>
        {/* Right Panel */}
        <div className="hidden md:flex w-0 md:w-[40%] lg:w-[60%] bg-gray-100 justify-end z-10 rounded-lg">
          <div className="h-[80%] w-[90%] mt-10 relative overflow-hidden">
            <img
              src="/Dashboard.png"
              alt=""
              className="w-full h-full object-left absolute top-0 -right-28 z-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const SignUp = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const setRegister = useRegisterStore((state) => state.setRegister);
  const [passwordType, setPasswordType] = useState("password");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [role, setRole] = useState("USER");
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
      email: "",
      role: "USER",
    },
  });

  const [submitting, setSubmitting] = useState(false);
  const [openTerms, setOpenTerms] = useState(false);
  const [openPrivacy, setOpenPrivacy] = useState(false);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setSubmitting(true);
    try {
      const response = await axios.post(
        REGISTER_URL,
        { ...values, role },
        {
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
          withCredentials: true,
        }
      );

      if (response.data) {
        setRegister({
          email: response.data.user.email,
          username: response.data.user.username,
          accessToken: response.data.access_token,
          role: values.role,
        });
      }
      setSubmitting(false);
      navigate("/dashboard");
    } catch (error: any) {
      setSubmitting(false);
      if (!error?.response) {
        toast({
          variant: "destructive",
          title: "Please Check Network.",
          action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
      } else if (error?.response?.status === 401) {
        toast({
          variant: "destructive",
          title: "User Unauthorized",
          action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
      } else if (error?.response?.status === 409) {
        toast({
          variant: "destructive",
          title: "User Already Exists",
          action: <ToastAction altText="Try again">Try again</ToastAction>,
        });
      } else {
        toast({
          variant: "destructive",
          title: "Registration Failed",
          action: <ToastAction altText="Try again">Try again</ToastAction>,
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
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="">Full Name *</FormLabel>
                  <FormControl>
                    <div
                      className={cn(
                        "flex gap-2 items-center border border-gray-200 rounded-lg px-2 shadow-sm",
                        {
                          "border-red-500":
                            form.formState.errors.username?.message,
                        }
                      )}
                    >
                      <CircleUserRound className="text-gray-500" size={18} />
                      <Input
                        className={cn(
                          "border-none focus:ring-0 focus:ring-offset-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                        )}
                        placeholder="Jack Sparrow"
                        {...field}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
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
                        className={cn("absolute bottom-2 right-3 text-gray-500", {
                          hidden: passwordType === "text",
                        })}
                        onClick={() => {
                          setPasswordType("text");
                        }}
                      />
                      <EyeOff
                        className={cn("absolute bottom-2 right-3 text-gray-500", {
                          hidden: passwordType === "password",
                        })}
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
            <div className="flex gap-2 items-center text-sm text-gray-500 pt-2">
              <Info size={16} className="text-gray-500" />
              <p className="text-xs text-gray-500">
                Password must be at least 8 characters and contain one special
                character
              </p>
            </div>
            <div className="pt-2">
              <label className="block text-xs text-gray-500 mb-1">
                Registering as *
              </label>
              <RadioGroup
                value={role}
                onValueChange={(val) => {
                  setRole(val);
                  form.setValue("role", val);
                }}
                className="flex gap-6 items-center"
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="USER" id="role-user" />
                  <label htmlFor="role-user" className="text-sm cursor-pointer">
                    User
                  </label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="HOST" id="role-host" />
                  <label htmlFor="role-host" className="text-sm cursor-pointer">
                    Host
                  </label>
                </div>
              </RadioGroup>
              <p className="text-xs text-gray-400 mt-1">
                Hosts can create and manage events. Users can only attend
                events.
              </p>
            </div>
          </div>
          <Button
            type="submit"
            disabled={submitting || !acceptTerms}
            className="rounded-lg text-white w-full"
          >
            {submitting ? <ClipLoader size={20} /> : "Register"}
          </Button>
        </form>
      </Form>

      <div className="flex gap-2 items-center text-sm text-gray-500 pt-2 mt-5">
        <Checkbox
          checked={acceptTerms}
          onCheckedChange={(checked) => setAcceptTerms(checked === true)}
        />
        <span className="text-sm text-gray-500">
          I agree to the{" "}
          <Dialog open={openTerms} onOpenChange={setOpenTerms}>
            <DialogTrigger asChild>
              <span
                className="text-primary-300 underline font-medium cursor-pointer"
                onClick={() => setOpenTerms(true)}
              >
                Terms of Service
              </span>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Terms of Service</DialogTitle>
                <DialogDescription>
                  {/* Replace this with your actual Terms of Service */}
                  <div className="max-h-80 overflow-y-auto text-left">
                    <p>
                      These are the placeholder Terms of Service. Please update
                      this content with your actual terms.
                    </p>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>{" "}
          and{" "}
          <Dialog open={openPrivacy} onOpenChange={setOpenPrivacy}>
            <DialogTrigger asChild>
              <span
                className="text-primary-300 underline font-medium cursor-pointer"
                onClick={() => setOpenPrivacy(true)}
              >
                Privacy Policy
              </span>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Privacy Policy</DialogTitle>
                <DialogDescription>
                  {/* Replace this with your actual Privacy Policy */}
                  <div className="max-h-80 overflow-y-auto text-left">
                    <p>
                      This is the placeholder Privacy Policy. Please update this
                      content with your actual policy.
                    </p>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </span>
      </div>
      <div className="mt-8 pt-8 text-center text-gray-700 text-sm">
        <p className="text-xs">
          &copy; {new Date().getFullYear()} Campus Tix. All rights reserved.
        </p>
      </div>
    </section>
  );
};

export default Register;
