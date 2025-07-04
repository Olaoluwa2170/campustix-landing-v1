/* eslint-disable @typescript-eslint/no-unused-vars */
import DefaultWidth from "@/lib/DefaultWidth";
import { cn, generateImageLink } from "@/lib/utils";
import { useEventStore } from "@/state/store";
import axios from "axios";
import { useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Progress } from "../ui/progress";
import UploadingEvent from "./component-creator/UploadingEvent";
import { SketchPicker } from "react-color";
import { toast } from "../ui/use-toast";

const UploadImage = () => {
  const [bgImage, setBgImage] = useState<File | Blob>(new Blob());
  const [color, setColor] = useState("#ff78c4");
  // const [pickColor, setPickColor] = useState(false)
  const [ticketImage, setTicketImage] = useState<File | Blob>(new Blob());
  const [loadingBg, setLoadingBg] = useState(false);
  const [loadingTicket, setLoadingTicket] = useState(false);
  const events = useEventStore();

  const BgfileSelectedHandler = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (event.target.files) {
      setBgImage(event.target.files[0]);
    }
  };
  const BgfileUploadHandler = async () => {
    if (bgImage) {
      const formData = new FormData();
      formData.append("file", bgImage);
      formData.append("upload_preset", "ie1pkcmo");
      setLoadingBg(true);
      try {
        const response = await axios.post(
          "https://api.cloudinary.com/v1_1/dkn4ebig9/image/upload",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        events.setBgImage(response.data.secure_url);
        setLoadingBg(false);
      } catch (error) {
        setLoadingBg(false);
        console.error("Error uploadingBg image:", error);
      }
    }
  };
  const TicketfileSelectedHandler = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (event.target.files) {
      setTicketImage(event.target.files[0]);
    }
  };
  const TicketfileUploadHandler = async () => {
    if (color === "#ff78c4") {
      toast({
        variant: "destructive",
        title: "Please select a color",
      });
      return;
    }
    if (ticketImage) {
      const formData = new FormData();
      formData.append("file", ticketImage);
      formData.append("upload_preset", "ie1pkcmo");
      setLoadingTicket(true);
      try {
        const response = await axios.post(
          "https://api.cloudinary.com/v1_1/dkn4ebig9/image/upload",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        const ticketUrl = generateImageLink(response.data.secure_url, color)
        events.setTicketImage(ticketUrl.url);
        events.setMobileTicketImage(ticketUrl.mobileUrl);
        setLoadingTicket(false);
      } catch (error) {
        setLoadingTicket(false);
        console.error("Error uploadingBg image:", error);
      }
    }
  };
  return (
    <>
      <div className="mb-10 dark:mb-0 dark:pb-20">
        <div className="bg-textcolor-1 dark:bg-gray-800 sticky top-0 z-[2]">
          <DefaultWidth className="max-w-[90vw] md:py-8 flex flex-col md:flex-row gap-2 py-2 md:gap-28">
            <h1 className="text-3xl font-bold font-jolly_lodger text-primary-300 text-shadow">
              Campus Tix
            </h1>
            <div className="space-y-2">
              <p className="text-xs font-medium dark:text-gray-50">
                Step 3 of 3: Upload Events Media
              </p>
              <div>
                <Progress
                  value={100}
                  className="h-1 w-56 bg-gray-200 dark:bg-gray-700"
                />
              </div>
            </div>
          </DefaultWidth>
        </div>
        <DefaultWidth className="space-y-10 mt-10">
          <div className="space-y-5 rounded-lg flex place-items-center place-content-center flex-col">
            <div className="space-y-2">
              <p className="font-black text-2xl text-center text-[#261b36] dark:text-gray-400">
                Upload Your Event Flier Here Please !!!
              </p>
              <p className="text-sm text-gray-600 text-center">
                Upload Images of your event for Better display
              </p>
            </div>
            <div
              style={{
                backgroundImage: `url('${events.bgImage ? events.bgImage : URL.createObjectURL(bgImage)}')`,
              }}
              className="max-w-[71.25rem] w-full bg-cover bg-center h-[25rem] mx-auto border border-slate-500 rounded-lg flex place-items-center place-content-center"
            >
              <Label
                htmlFor="backgroundImage"
                className="border px-2 rounded bg-slate-200 font-semibold border-primary-300 hover:bg-slate-100 duration-300 py-3 shadow cursor-pointer"
                onClick={() => {
                  events.setBgImage(undefined);
                }}
              >
                {!events.bgImage ? "Upload Background Image" : "Change Image"}
              </Label>
              <Input
                className="cursor-pointer border-none. h-fit w-fit hidden"
                id="backgroundImage"
                type="file"
                onChange={BgfileSelectedHandler}
              />
            </div>
            <Button
              onClick={BgfileUploadHandler}
              disabled={loadingBg || !bgImage || events.bgImage ? true : false}
              className={cn("px-[12.5rem] lg:w-fit w-[30vw]", {
                "bg-green-500": events.bgImage,
                "bg-red-500": !events.bgImage,
              })}
            >
              {loadingBg ? (
                <ClipLoader size={20} color="white" />
              ) : events.bgImage ? (
                "Uploaded"
              ) : (
                "Upload"
              )}
            </Button>
          </div>
          <div className="flex lg:flex-row-reverse flex-col-reverse items-center gap-44 justify-center pt-[4.375rem] ">
            <div className="space-y-5 flex place-content-center place-items-center flex-col .pt-[4.375rem] shrink-0">
              <div className="space-y-2">
                <p className="font-black text-2xl text-center text-[#261b36] dark:text-gray-400">
                  Upload Your Ticket Image Here(if any)
                </p>
                <p className="text-sm text-gray-600 text-center">
                  Upload Images of your tickets
                </p>
                <p className="md:text-sm text-xs text-center font-extralight dark:text-gray-400">
                  Note - The Ticket QR code will be found on of the
                  ticket
                </p>
              </div>
              <div className="flex items-center gap-10">
                <div
                  style={{
                    backgroundImage: `url('${events.ticketImage ? events.ticketImage : URL.createObjectURL(ticketImage)}')`,
                  }}
                  className="flex place-items-center place-content-center max-w-[95%] w-full md:max-w-[55rem] bg-cover bg-center md:w-[35rem] mx-auto h-[15rem] border border-slate-500 rounded-lg"
                >
                  <Label
                    htmlFor="ticketBg"
                    className="border px-2 rounded bg-slate-200 font-semibold border-primary-300 hover:bg-slate-100 duration-300 py-3 shadow cursor-pointer"
                    onClick={() => {
                      events.setTicketImage(undefined);
                    }}
                  >
                    {!events.ticketImage
                      ? "Upload Ticket Image"
                      : "Change Image"}
                  </Label>
                  <Input
                    className="cursor-pointer w-fit hidden"
                    type="file"
                    id="ticketBg"
                    onChange={TicketfileSelectedHandler}
                  />
                </div>
              </div>
              <Button
                onClick={TicketfileUploadHandler}
                disabled={
                  loadingTicket || !ticketImage || events.ticketImage
                    ? true
                    : false
                }
                className={cn("lg:w-fit w-[30vw] px-[12.5rem]", {
                  "bg-green-500": events.ticketImage,
                  "bg-red-500": !events.ticketImage,
                })}
              >
                {loadingTicket ? (
                  <ClipLoader size={20} color="white" />
                ) : events.ticketImage ? (
                  "Uploaded"
                ) : (
                  "Upload"
                )}
              </Button>
            </div>
            <div className="flex flex-col items-center gap-4 p-4 dark:text-white">
              <label
                className="font-semibold"
              >
                Pick an event theme Color:
              </label>
                <SketchPicker
                  color={color}
                  onChange={(updatedColor: { hex: string }) =>
                    setColor(updatedColor.hex)
                  }
                />
              <p
                className="text-lg font-medium dark:bg-gray-200 text-center min-w-64"
                style={{ color }}
              >
                Selected Color: {color}
              </p>
            </div>
          </div>
          <section>
            <UploadingEvent />
          </section>
        </DefaultWidth>
      </div>
    </>
  );
};

export default UploadImage;
