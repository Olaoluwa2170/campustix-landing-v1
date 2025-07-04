"use client";

import type React from "react";

import { axiosPrivate } from "@/api/axios";
import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  queryKey,
  useGetBanks,
  useResolveBank,
} from "@/lib/react-query/query_mutation";
import { useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, CreditCard, Receipt } from "lucide-react";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import { toast } from "../ui/use-toast";
import { ComboboxBank } from "./comboboxBank";
import { DialogClose } from "@/components/ui/dialog";
import { AxiosError } from "axios";
import { Link } from "react-router-dom";

export function CheckoutDialog({
  balance,
  isOpen,
  setIsOpen,
}: {
  balance: string;
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [accountNumber, setAccountNumber] = useState("");
  const [requestSent, setRequestSent] = useState(false);
  const queryClient = useQueryClient();
  const [selectedBank, setSelectedBank] = useState<{
    name: string;
    code: string;
  } | null>(null);
  const [accountName, setAccountName] = useState<string | null>(null);
  const { data: banks, isLoading } = useGetBanks();

  const resolveBank = useResolveBank();

  const handleResolveBank = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setAccountNumber(e.target.value);
    if (selectedBank?.code && e.target.value.length === 10) {
      const response = await resolveBank.mutateAsync({
        bankCode: selectedBank?.code || "",
        accountNumber: e.target.value,
      });
      setAccountName(response.data.account_name);
      // setAccountNumber(e.target.value);

      toast({
        title: "Account resolved successfully. ",
        variant: "successful",
      });

      resolveBank.error &&
        toast({
          title: "Account resolved failed.",
          description: "Please try again, or try a different account number.",
          variant: "destructive",
        });
    }
  };

  useEffect(() => {
    if (!isOpen) {
      setRequestSent(false);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (step === 1) {
      setStep(2);
    }
  };

  const handleCheckout = async (value: string) => {
    if (value?.length === 6) {
      setLoading(true);
      try {
        await axiosPrivate.post("/api/events/withdrawal-request", {
          accountNumber: Number(accountNumber),
          amount: Number(amount),
          accountName: accountName,
          pin: value,
        });
        toast({
          title: "Withdrawal request submitted successfully.",
          variant: "successful",
        });
        queryClient.invalidateQueries({
          queryKey: [queryKey.events],
        });
        queryClient.invalidateQueries({
          queryKey: [queryKey.eventsIdCreator],
        });
        queryClient.invalidateQueries({
          queryKey: [queryKey.user],
        });
        setRequestSent(true);
        setStep(1);
      } catch (error: unknown) {
        toast({
          title: ((error as AxiosError)?.response?.data as { message: string })
            ?.message,
          description: "Please check and retry",
          variant: "destructive",
        });

        // setStep(1);
      } finally {
        setLoading(false);
        // setStep(1);
      }
    }
  };

  return (
    // <Dialog>

    <DialogContent className="sm:max-w-[425px] dark:text-white">
      {requestSent ? (
        <div className="flex flex-col items-center justify-center h-full gap-2">
          <img src="greenTick.png" alt="Success" className="h-20 w-20 mb-4" />
          <h2 className="text-lg font-medium">Withdrawal Request Sent</h2>
          <p className="text-sm text-center text-muted-foreground">
            Your withdrawal request of{" "}
            <span className="font-bold">₦{amount}</span> has been sent
            successfully.
          </p>
          <DialogClose
            className="border px-4 py-2 rounded mt-2"
            type="button"
            onClick={() => {
              setRequestSent(false);
              setStep(1);
              setAmount("");
            }}
          >
            Close
          </DialogClose>
        </div>
      ) : (
        <>
          <Button
            className="flex gap-2 w-fit my-2"
            variant={"secondary"}
            onClick={() => {
              step === 1
                ? setIsOpen(false)
                : setStep((prev) => (prev === 2 ? 1 : 1));
            }}
            disabled={loading}
          >
            <ChevronLeft strokeWidth={1.5} strokeOpacity={0.5} />
            Back
          </Button>
          {/* <Button
            className="w-fit my-2"
            variant={"outline"}
            onClick={() => {
              step === 1
                ? setIsOpen(false)
                : setStep((prev) => (prev === 2 ? 1 : 1));
            }}
            disabled={loading}
          >
            Back
          </Button> */}
          {step === 2 && (
            <div className="flex flex-col items-center gap-10 min-h-[50vh]">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  Please Enter your 6 digit pin
                </DialogTitle>
                <p className="text-sm font-thin">
                  To Complete withdraw request
                </p>
                <DialogDescription className="pt-10 space-y-3">
                  <p>Withdrawing - ₦{amount} </p>
                  <p>Bank Name - {selectedBank?.name} </p>
                  <p>Name - {accountName}</p>
                  <p>Account Number - {accountNumber}</p>
                </DialogDescription>
                {loading && (
                  <div className="text-[#2563eb] flex items-center gap-2">
                    {" "}
                    Please Wait <ClipLoader size={20} color="#2563eb" />
                  </div>
                )}
              </DialogHeader>
              <p className="text-xs text-left text-muted-foreground">
                Please note: Your withdrawal request will be processed promptly.
                However, it may take a short while for the funds to reflect in
                your account. Ensure all details are accurate to avoid delays.
              </p>
              <InputOTP
                maxLength={6}
                // value={pin}
                onChange={handleCheckout}
                disabled={loading}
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
                </InputOTPGroup>
              </InputOTP>
              <Link
                to="reset-pin"
                className="text-primary-300 text-xs font-bold"
              >
                Reset Pin
              </Link>
            </div>
          )}
          {step === 1 && (
            <div>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Complete Your Withdrawal
                </DialogTitle>
                <DialogDescription>
                  Enter your payment details below to complete your purchase.
                </DialogDescription>
              </DialogHeader>
              <div className="bg-primary/10 py-3 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Balance:</span>
                  <span className="text-lg font-bold">{balance}</span>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="bank">Select Bank</Label>
                {isLoading ? (
                  <ClipLoader color="black" size={20} />
                ) : (
                  <ComboboxBank
                    placeholder="Search banks..."
                    data={banks || []}
                    setValue={setSelectedBank}
                    value={selectedBank}
                    dropdownWidth="w-max"
                  />
                )}
              </div>
              <div>
                <Label htmlFor="accountNumber" className="text-left">
                  Account Number
                </Label>
                <div className="col-span-3 relative">
                  <Input
                    disabled={!selectedBank || resolveBank.isPending}
                    id="accountNumber"
                    placeholder="1234 5678 9012 3456"
                    value={accountNumber}
                    onChange={handleResolveBank}
                    className="pl-10"
                  />
                  <CreditCard className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                </div>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="">
                  <div className="gap-2 flex-col flex">
                    <Label htmlFor="accountName" className="text-left">
                      Account Name
                    </Label>
                    <div className="col-span-3 relative">
                      <Input
                        id="accountName"
                        placeholder="1234 5678 9012 3456"
                        value={accountName || ""}
                        className="pl-10"
                        disabled
                      />
                      <CreditCard className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    </div>
                    {resolveBank.isPending && (
                      <p className="text-sm text-muted-foreground text-blue-600">
                        Confirming Account{" "}
                        <ClipLoader color="#2563eb" size={10} />
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-4">
                  <div className="gap-2 flex-col flex">
                    <Label htmlFor="amount" className="text-left">
                      Amount
                    </Label>
                    <div className="col-span-3 relative">
                      <Input
                        id="amount"
                        placeholder="00.00"
                        value={amount}
                        type="number"
                        onChange={(e) => setAmount(e.target.value)}
                        className="pl-10"
                      />
                      <Receipt className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    </div>
                  </div>
                </div>
                <DialogFooter className="mt-4">
                  {/* <Button variant="outline" type="button">
                    Cancel
                  </Button> */}
                  <Button
                    type="submit"
                    disabled={
                      loading || !accountName || !accountNumber || !amount
                    }
                  >
                    {loading ? "Processing..." : `Withdraw`}
                  </Button>
                </DialogFooter>
              </form>
            </div>
          )}
        </>
      )}
    </DialogContent>
    // </Dialog>
  );
}
