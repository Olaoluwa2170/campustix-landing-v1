import DefaultWidth from "@/lib/DefaultWidth";
import NavLinks from "@/lib/nav-links";
import { cn } from "@/lib/utils";
import { useDiscoverySearchStore, useRegisterStore } from "@/state/store";
import { PlusIcon } from "@radix-ui/react-icons";
import { LogIn, LogOut, Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
// import { ThemeToggle } from "../theme-toggle";
import { Button } from "../ui/button";
import { Input } from "../ui/input";


// import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { ROUTE_PATHS } from "@/lib/routes";

const MainNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { name, setName } = useDiscoverySearchStore();
  const role = useRegisterStore((state) => state.register?.role);
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;
  // console.log(role);

  // const userName = useRegisterStore((state) => state.register?.username);
  // const profileImage = useRegisterStore(
  //   (state) => state.register?.profileImage
  // );
  // const accessToken = useRegisterStore((state) => state.register?.accessToken);

  return (
    <>
      <nav className="sticky top-0 z-[3] w-full bg-gray-50/80 backdrop-blur-md">
        <DefaultWidth className="md:max-w-[90vw]">
          <div
            className={cn(
              "relative flex w-full items-center justify-between py-5",
              {
                "py-3": role === "HOST",
              }
            )}
          >
            <Link
              className="md:min-w-[100px] relative flex items-center justify-center"
              to={"/"}
            >
              <img
                src="/Campus tix.png"
                alt="Campus Tix Logo"
                className={cn("h-12 object-contain", {
                  "md:h-12 xl:h-12 h-8": pathname === "/discover",
                })}
                style={{
                  width: "auto",
                  maxWidth: "100%",
                  objectPosition: "center",
                }}
              />
            </Link>

            {pathname === "/discover" && (
              <div className="flex-1 md:px-20">
                <div className="relative">
                  <img
                    src="/ai-star.png"
                    alt=""
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                  />
                  <Input
                    type="text"
                    placeholder="Search for an event"
                    className="w-full px-10 border-primary-300 rounded-xl focus-visible:ring-0 focus-visible:ring-offset-0 py-6"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <Search
                    size={20}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  />
                </div>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-16">
              <ul className="flex gap-8 font-medium">
                <NavLinks />
              </ul>
              <div className="flex items-center gap-5">
                <Button
                  variant="outline"
                  className="rounded-xl"
                  onClick={() =>
                    window.open("https://app.campustix.xyz", "_blank")
                  }
                >
                  Login
                </Button>
              </div>
            </div>

            {/* Mobile Navigation */}
            <div
              className={cn(
                "absolute top-full left-0 right-0 bg-gray-50/95 backdrop-blur-md border-t md:hidden",
                {
                  hidden: !isMenuOpen,
                }
              )}
            >
              <div className="px-4 py-4 space-y-4">
                <ul className="flex flex-col gap-4">
                  <NavLinks />
                </ul>
                <div className="flex flex-col gap-4 pt-4 border-t">
                  <Button
                    variant="outline"
                    className="rounded-xl w-full"
                    onClick={() =>
                      window.open("https://app.campustix.xyz", "_blank")
                    }
                  >
                    Login
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </DefaultWidth>
      </nav>
      <section>
        <Outlet />
      </section>
    </>
  );
};

export const CreateEventButton = ({
  accessToken,
  role
}: {
  accessToken: string | undefined;
  role: string
}) => {
  // const { register, setRegister } = useRegisterStore();
  const [updateRole, setUpdateRole] = useState(false);
  const handleBecomeHost = async () => {
    // const response = await fetch("/api/auth/become-host", {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Authorization: `Bearer ${accessToken}`,
    //   },
    // });
    // if (response.ok) {
    //   const data = await response.json();
    //   setRegister({ ...register, role: data.role });
    //   setUpdateRole(false);
    // } else {
    //   console.error("Failed to update role");
    // }
  };


  const navigate = useNavigate();
  
  
  return (
    <div className="h-[30px]">
      <Button
        onClick={() => {
          if (accessToken) {
            if (role === "HOST") {
              navigate("/creator/onboarding");
            }
            setUpdateRole(true);
          } else {
            navigate("/login?create=true");
          }
        }}
        className="rounded-xl bg-primary-300 text-white shadow-lg hover:bg-purple-600 hover:py-5 hover:transition-all hover:duration-500"
      >
        Create Event
        <div className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-white">
          <PlusIcon width={10} height={10} className="text-black" />
        </div>
      </Button>
      <Dialog open={updateRole} onOpenChange={setUpdateRole}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">
              Hold Up, Superstar! 🌟
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
              To create an event, you need to become a host first. No biggie —
              it's a quick process and totally worth it. Plus, you get to sound
              fancy 😎
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              As a host, you'll unlock the power to craft awesome events, invite
              guests, and maybe even become a legend.
            </p>
            <p>
              Just click the button below to send a request. We'll handle the
              boring stuff so you can focus on the fun part. 🎉
            </p>
          </div>

          <DialogFooter className="mt-6">
            <Button type="button" onClick={handleBecomeHost}>
              Request Host Access 🚀
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export const GetStarted = () => {
  return (
    <div className="h-[30px]">
      <Link to={"/login"}>
        <Button className="rounded-xl w-full bg-primary-300 text-white shadow-lg hover:bg-purple-600 hover:py-5 hover:transition-all hover:duration-500">
          Login / Sign up
          <div className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-white">
            <LogIn width={10} height={10} className="text-black" />
          </div>
        </Button>
      </Link>
    </div>
  );
};

export const Logout = () => {
  const logout = useRegisterStore((state) => state.logOut);
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate("/login", { replace: true });
    
    logout();
  };
  return (
    <div className="h-[30px]">
      <Button
        onClick={handleLogout}
        className="rounded-xl w-full bg-primary-300 text-white shadow-lg hover:bg-purple-600 hover:py-5 hover:transition-all hover:duration-500"
      >
        Logout
        <div className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-white">
          <LogOut width={10} height={10} className="text-black" />
        </div>
      </Button>
    </div>
  );
};

// const DarkMode = () => {
//   return (
//     <div className="h-[30px]">
//       <ThemeToggle />
//     </div>
//   );
// };

export default MainNav;
