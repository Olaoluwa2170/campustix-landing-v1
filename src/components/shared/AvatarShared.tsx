import { useRegisterStore } from "@/state/store";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { toast } from "../ui/use-toast";

const AvatarShared = ({
  username,
  profileImage,
  role,
}: {
  username: string;
  profileImage?: string;
  role?: string;
}) => {
  const navigate = useNavigate();
  const logout = useRegisterStore((state) => state.logOut);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const axiosPrivate = useAxiosPrivate();

  // Add cleanup effect
  useEffect(() => {
    return () => {
      document.body.style.pointerEvents = "";
      document.documentElement.style.pointerEvents = "";
    };
  }, []);

  const signOut = async () => {
    try {
      await axiosPrivate.get("/api/auth/logout", {
        withCredentials: true,
      });
      logout();
      navigate("/login");
      toast({ title: "Logged out successfully" });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to logout. Please try again.",
        variant: "destructive",
      });
    } finally {
      setShowLogoutDialog(false);
    }
  };

  const handleLogoutClick = () => {
    setShowLogoutDialog(true);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setShowLogoutDialog(open);

    if (!open) {
      // Multiple cleanup attempts to ensure proper cleanup
      const cleanup = () => {
        document.body.style.pointerEvents = "";
        document.documentElement.style.pointerEvents = "";

        // Remove all elements with pointer-events style
        document.querySelectorAll('[style*="pointer-events"]').forEach((el) => {
          if (el instanceof HTMLElement) {
            el.style.pointerEvents = "";
          }
        });

        // Remove dialog overlays
        document
          .querySelectorAll('[data-radix-portal], [role="dialog"]')
          .forEach((el) => {
            if (el.parentNode) {
              el.parentNode.removeChild(el);
            }
          });
      };

      cleanup();
      setTimeout(cleanup, 100);
      setTimeout(cleanup, 300);
      setTimeout(cleanup, 500);
    }
  };

  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className="mt-2 cursor-pointer ml-auto h-12 w-12 rounded-full mr-2">
            <AvatarImage src={profileImage ?? ""} alt={username} />
            <AvatarFallback className="bg-gray-900 text-[#fdfcfc]">
              {username.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() => navigate("/dashboard")}
            disabled={role !== "HOST"}
          >
            Dashboard
          </DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuItem>Support</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            className="text-red-600 focus:text-red-600"
            onClick={handleLogoutClick}
          >
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog
        open={showLogoutDialog}
        onOpenChange={handleDialogOpenChange}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="dark:text-white">
              Are you sure you want to logout?
            </AlertDialogTitle>
            <AlertDialogDescription>
              You will be redirected to the login page and will need to sign in
              again to access your account.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={signOut}
              className="bg-red-600 hover:bg-red-700"
            >
              Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AvatarShared;
