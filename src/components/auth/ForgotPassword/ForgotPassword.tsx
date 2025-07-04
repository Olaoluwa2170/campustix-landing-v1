import axios from "@/api/axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import { AxiosError } from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  return (
    <form className="max-w-md">
      <h2 className="text-lg font-semibold">Forgot Password</h2>
      <p className="text-sm text-gray-600 mb-4">
        An OTP would be sent to the email you provide.
      </p>
      <div className="flex items-center space-x-2">
        <div className="grid flex-1 gap-2">
          <div>
            <Label htmlFor="email" className="sr-only">
              Email
            </Label>
            <Input
              id="email"
              defaultValue={email}
              className=""
              type="email"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <Button
          type="submit"
          variant="secondary"
          className=""
          disabled={!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || loading}
          onClick={async (e) => {
            e.preventDefault();
            setLoading(true);
            try {
              const response = await axios.post("/api/auth/forgot-password", {
                email,
              });
              toast({
                description: "An OTP has been sent to your email",
                variant: "successful",
              });
              console.log(response);
              navigate(`/reset-password?email=${email}`);
              setLoading(false);
            } catch (error) {
              toast({
                description:
                  (error as AxiosError<{ message: string }>)?.response?.data
                    ?.message || "An unexpected error occurred",
                variant: "destructive",
              });
              setLoading(false);
            }
          }}
        >
          {loading ? "Loading..." : "Submit"}
        </Button>
      </div>
    </form>
  );
}
