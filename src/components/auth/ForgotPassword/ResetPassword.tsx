import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/use-toast";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useState } from "react";
import axios, { AxiosError } from "axios";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import { useNavigate } from "react-router-dom";
export function ResetPassword() {
  const searchParams = new URLSearchParams(window.location.search);

  const emailParams = searchParams.get("email");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState(emailParams);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  return (
    <form className="max-w-md p-4 rounded-md">
      <h2 className="text-lg font-semibold">Reset Password</h2>
      <p className="text-sm text-gray-600 mb-4">Please do not share OTP.</p>
      <div className="flex items-center space-x-2 gap-10">
        <div className="grid flex-1 gap-6">
          <div className="space-y-3">
            <Label htmlFor="email" className="sr-only.">
              Email
            </Label>
            <Input
              id="email"
              defaultValue={email ?? ""}
              className=""
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-4">
            <Label htmlFor="otp" className="sr-only.">
              Enter OTP
            </Label>
            <div className="w-full flex items-center gap-2 justify-center">
              <InputOTP
                maxLength={7}
                className="w-full"
                pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
                value={otp}
                onChange={(value) => {
                  setOtp(value);
                }}
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup>
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                  <InputOTPSlot index={6} />
                </InputOTPGroup>
              </InputOTP>
            </div>
          </div>
          <div className="space-y-3">
            <Label htmlFor="link" className="sr-only.">
              New Password
            </Label>
            <Input
              id="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <Button
          type="submit"
          
          variant="secondary"
          disabled={!otp || !newPassword || !email || loading} 
          onClick={async (e) => {
            e.preventDefault();
            try {
              setLoading(true);
              const response = await axios.post("/api/auth/reset-password", {
                email,
                otp,
                newPassword,
              });
              console.log(response);
              toast({
                description: "Password Set Successfully, Redirecting...",
                variant: "successful",
              });
              console.log(response);
              navigate(`/login`);
              setLoading(false);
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
