import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QrReader } from "@blackbox-vision/react-qr-reader";
import { useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import useAxiosPrivate from "./components/hooks/useAxiosPrivate";
import { toast } from "./components/ui/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { queryKey } from "./lib/react-query/query_mutation";
import { ClipboardPaste } from "lucide-react";

const VerifyTicketHost = ({ initialticketId = "" }) => {
  const [ticketId, setticketId] = useState(initialticketId);
  const [qrScanResult, setQrScanResult] = useState(null);
  const [scanning, setScanning] = useState(false);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleQrResult = (result: any, error: any) => {
    if (result) {
      setQrScanResult(result?.text);
      setticketId(result?.text);
      setScanning(false);
    }

    if (error) {
      toast({
        title: "QR Scan Error",
        description: "Unable to read QR code. Please try again.",
        variant: "destructive",
      })
    }
  };

  const [isLoading, setIsLoading] = useState(false);
  const queryClient = useQueryClient();
  const [data, setData] = useState<{ active?: boolean; data?: { message: string }; message?: string } | null >(null)
  const axios = useAxiosPrivate();
  const handleVerify = () => {
    if (!ticketId) {
      toast({
        title: "Please enter or scan a reference code.",
        variant: "destructive",
      });
      return;
    }
    // Perform your ticket verification logic here
    setIsLoading(true)
    axios.get(`/api/verify-host/${ticketId}`)
      .then((response) => {
        setData(response.data)
        toast({
          title: "Ticket Verified",
          description: response.data.message,
          variant: "successful",
        });
        queryClient.invalidateQueries({
          queryKey: [queryKey.eventsIdCreator]
        })
        setIsLoading(false)
      })
      .catch((error) => {
        // console.log(error)
        toast({
          title: "Verification Failed",
          description: error?.response.data.message || "An error occurred",
          variant: "destructive",
        });
        setIsLoading(false)
      });

  };

  return (
    <div className="flex flex-col gap-y-4">
      <div className="border rounded flex gap-2 items-center p-2 bg-gray-100 dark:bg-transparent">
        <Input
          type="text"
          placeholder="Enter Reference Code"
          value={ticketId}
          onChange={(e) => setticketId(e.target.value)}
          className="p-2 text-black border-none focus:outline-none  focus-visible:ring-offset-0 focus-visible:border-none focus-visible:ring-0"
        />
        <ClipboardPaste
          className="text-gray-500 cursor-pointer hover:text-gray-700"
          onClick={() => {
            navigator.clipboard
              .readText()
              .then((text) => {
                setticketId(text);
                toast({
                  title: "Pasted from Clipboard",
                  description: "The reference code has been pasted.",
                  variant: "successful",
                });
              })
              .catch(() => {
                toast({
                  title: "Paste Failed",
                  description: "Unable to read from clipboard.",
                  variant: "destructive",
                });
              });
          }}
        />
      </div>
      {isLoading ? (
        <div className="text-sm text-gray-400 flex items-center gap-2">
          Confirming <ClipLoader size={20} color="white" />
        </div>
      ) : !ticketId ? (
        <p className="text-gray-400">Enter 10 digit reference Code</p>
      ) : data?.active ? (
        <p className="text-gray-400">{data?.data?.message}</p>
      ) : (
        <p>{data?.message}</p>
      )}
      <Button
        onClick={handleVerify}
        className="w-full bg-green-500 text-white"
        // disabled={ticketId.length < 10 || ticketId.length > 10}
      >
        {isLoading ? "loading..." : `Verify Ticket`}
      </Button>
      <Button
        onClick={() => setScanning((prev) => !prev)}
        className="w-full bg-blue-500 text-white"
      >
        {scanning ? "Stop Scanning" : "Scan QR Code"}
      </Button>
      {scanning && (
        <div className="mt-4 border rounded-md overflow-hidden">
          <QrReader
            onResult={handleQrResult}
            constraints={{
              facingMode: "environment",
              aspectRatio: 1, // Force a square view for better framing
            }}
            containerStyle={{
              width: "100%",
              maxWidth: "400px",
              borderRadius: "12px",
              overflow: "hidden",
              margin: "0 auto",
            }}
            videoStyle={{
              width: "100%",
              objectFit: "cover", // Ensures the video covers the container area
            }}
          />
        </div>
      )}
      {qrScanResult && (
        <p className="text-sm text-gray-500 mt-2">
          Scanned QR Reference: {qrScanResult}
        </p>
      )}
    </div>
  );
};

export default VerifyTicketHost;
