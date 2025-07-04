import { Link, Outlet, useNavigate } from "react-router-dom";


import {
  AlignVerticalJustifyCenterIcon,
  ChevronLeft,
  Home,
  LineChart,
  Package2,
  PanelLeft
} from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";


import {
  Settings
} from "lucide-react";

import axios from "@/api/axios";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "@/components/ui/use-toast";
import { useRegisterStore } from "@/state/store";
import { LogOut } from "lucide-react";
import AvatarShared from "../shared/AvatarShared";

const DashboardSideNav = () => {

  // eslint-disable-next-line @typescript-eslint/no-explicit-any


  // back line 197
  const logout = useRegisterStore((state) => state.logOut);
  const navigate = useNavigate();
  const signOut = async () => {
    try {
      await axios.get("/auth/logout", {
        withCredentials: true,
      });
    } catch (error) {
      // console.log(error);
    }
    logout();
    navigate("/login");
    toast({ title: "Logged out successfully" }); 
  };


 const { username } = useRegisterStore((state) => state.register);

  return (
    <div className="flex flex-col sm:gap-4 sm:pl-14 dark:bg-gray-950/30">
      <div className="sticky top-0 w-full dark:bg-gray-950/30 z-[2] bg-white/30 backdrop-blur-md">
        <div className="flex items-center justify-between bg-background px-6 py-2">
          <div className="">
            <Button
              className="flex gap-2"
              variant={"secondary"}
              onClick={() => navigate(-1)}
              // disabled={isLoading}
            >
              <ChevronLeft strokeWidth={1.5} strokeOpacity={0.5} />
              Back
            </Button>
          </div>
          <ThemeToggle />
        </div>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="sm:hidden">
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="left"
              className="sm:max-w-xs dark:text-gray-400"
            >
              <nav className="grid gap-6 text-lg font-medium">
                <Link
                  to="/"
                  className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
                >
                  <Package2 className="h-5 w-5 transition-all group-hover:scale-110" />
                  <span className="sr-only">Campus Tix</span>
                </Link>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
                >
                  <Home className="h-5 w-5" />
                  Dashboard
                </Link>
                <Link
                  to="/dashboard/withdrawal-request"
                  className="flex items-center gap-4 px-2.5 text-foreground"
                >
                  <AlignVerticalJustifyCenterIcon className="h-5 w-5" />
                  Events
                </Link>
                <a
                  href="#"
                  className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
                >
                  <LineChart className="h-5 w-5" />
                  Settings
                </a>
              </nav>
            </SheetContent>
          </Sheet>
          <Breadcrumb className="hidden md:flex w-full">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/dashboard">Dashboard</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/dashboard/withdrawal-request">Events</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="flex justify-end w-full">
            <AvatarShared username={username} role='HOST'/>
          </div>
        </header>
      </div>
      {/* <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14"> */}
      <div className="flex min-h-screen w-full flex-col bg-muted/40 text-gray-950 dark:bg-gray-950 dark:text-gray-50">
        <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
          <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
            <a
              href="#"
              className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
            >
              <Package2 className="h-4 w-4 transition-all group-hover:scale-110" />
              <span className="sr-only">Acme Inc</span>
            </a>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    to="/dashboard"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                  >
                    <Home className="h-5 w-5" />
                    <span className="sr-only">Dashboard</span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">Dashboard</TooltipContent>
              </Tooltip>
            </TooltipProvider>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link
                    to="/dashboard/withdrawal-request"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                  >
                    <AlignVerticalJustifyCenterIcon className="h-5 w-5" />
                    <span className="sr-only">Withdraw Request</span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">Withdraw Request</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </nav>
          <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href="#"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8"
                  >
                    <Settings className="h-5 w-5" />
                    <span className="sr-only">Settings</span>
                  </a>
                </TooltipTrigger>
                <TooltipContent side="right">Settings</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </nav>
          <div className="flex flex-col items-center gap-4 px-2 sm:py-5">
            <LogOut
              onClick={signOut}
              className="cursor-pointer"
              strokeWidth={1.5}
            />
          </div>
        </aside>

        <Outlet />
      </div>
    </div>
    // </div>
  );
};

export default DashboardSideNav;
