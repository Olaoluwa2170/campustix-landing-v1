import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "./components/ui/button";
import { toast } from "./components/ui/use-toast";
import { useVerifyTicket } from "./lib/react-query/query_mutation";
import { useRegisterStore } from "./state/store";

export default function PaymentVerification() {
  const [searchParams] = useSearchParams();
  const reference = searchParams.get("reference");
  // eslint-disable-next-line @typescript-eslint/no-unused-vars, @typescript-eslint/no-explicit-any

  const { username } = useRegisterStore((state) => state.register);
  const [verifyInput, setVerifyInput] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  // const tickets: { [key: number]: string } = {};

  const clearUrlParams = () => {
    navigate(location.pathname, { replace: true });
  };

  // const axiosPrivate = useAxiosPrivate();

  useEffect(() => {
    if (!reference && !verifyInput) {
      toast({
        title: "Invalid reference",
        description: "Invalid payment reference. Please try again.",
        variant: "destructive",
      });
    }
  }, [reference, verifyInput]);

  const { data, isLoading, error } = useVerifyTicket(reference ?? "");
  console.log(data, error, 'outside')

  if (!isLoading && data.status) {
    console.log(data)
    toast({
      title: data.message,
      variant: data.status === "success" ? "successful" : "destructive",
    });
  }

  if (error) {
    toast({
      title: "Failed Payment",
      description: `${error.message}`,
      variant: "destructive",
    });

    navigate("/ticket-history", { replace: true });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-800">
      <Card className="w-full max-w-3xl">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            Payment Verification
          </CardTitle>
          <CardDescription className="text-center">
            {isLoading
              ? "Please wait while we verify your payment"
              : data?.status != "success"
              // : error
                ? "Verification failed. Please try again."
                : "Verification complete"}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center p-6 ">
          {!verifyInput &&
            (isLoading ? (
              <div className="flex flex-col items-center space-y-4">
                <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
                <p
                  className="text-lg font-medium text-gray-700"
                  aria-live="polite"
                >
                  Verifying payment...
                </p>
              </div>
            ) : data?.status != "success" ? (
              <p
                className="text-lg font-medium text-red-500"
                aria-live="polite"
              >
                Verification failed. Please try again.
              </p>
            ) : (
              <div className="flex flex-col items-center space-y-4 ">
                <div className="text-center space-y-4 font-bold">
                  <p className="text-3xl text-green-600">
                    Thank you {username} your order is Complete{" "}
                  </p>
                  <p className="text-semibold">
                    Your reference code is {reference}
                  </p>
                </div>
                <Button
                  className="bg-green-600 hover:bg-green-600"
                  onClick={() =>
                    navigate(`/ticket-view?reference=${reference}`)
                  }
                >
                  View your ticket
                </Button>
                <div className="py-5">
                  <CheckCircle className="h-12 w-12 text-green-500" />
                </div>
                <p
                  className="text-lg font-medium text-gray-700 flex flex-col items-center gap-2"
                  aria-live="polite"
                >
                  Payment verified successfully!{" "}
                  <span
                    className="text-sm cursor-pointer text-primary-300"
                    onClick={() => {
                      setVerifyInput(true);
                      clearUrlParams();
                    }}
                  >
                    Verify Another Ticket?
                  </span>
                </p>
              </div>
            ))}
          {verifyInput && (
            <div className="flex flex-col items-center space-y-4">
              <input
                type="text"
                placeholder="Enter new reference"
                className="p-2 border border-gray-300 rounded"
                // onChange={}
              />
              <Button onClick={() => setVerifyInput(false)}>
                Check Status
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
