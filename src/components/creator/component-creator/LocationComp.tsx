import { cn } from "@/lib/utils";
import { useEventStore } from "@/state/store";
import { EyeOff, MapPin, RadioTower } from "lucide-react";
import CustomInput from "@/components/ui/custom-input";

const LocationComp = () => {
  const event = useEventStore();
  return (
    <div className="space-y-6">
      <div className="flex gap-3">
        {LocationOptions.map((options) => {
          return (
            <div
              key={options.title}
              onClick={() => {
                event.setLocationType(options.title);
                options.title === "Undisclosed Venue" &&
                  event.setLocation({
                    landmark: undefined,
                    venue: undefined,
                    campus: undefined,
                  });
              }}
              className={cn(
                "bg-gray-800 hover:bg-gray-600 text-sm hover:text-white text-gray-400 cursor-pointer p-2 px-3 duration-500 flex gap-2 rounded-lg",
                {
                  "bg-gray-600 text-white":
                    options.title === event.locationType,
                }
              )}
            >
              <options.icon className="w-5 text-white" />
              {options.title}
            </div>
          );
        })}
      </div>
      {event.locationType === "Venue" && (
        <div className="border p-4 border-gray-500 rounded space-y-4">
          <div className="flex items-center gap-2">
            <MapPin />
            <span className="font-medium">Location Information</span>
          </div>

          {/* Landmark Input */}
          <div className="flex lg:flew-row flex-col gap-2">
            <div className="flex items-center px-2 py-2 border rounded border-gray-300">
              <CustomInput
                id="Landmark"
                placeholder="Love Garden"
                setChange={(value: string | undefined) =>
                  event.setLocation({
                    ...event.location,
                    landmark: value as string,
                  })
                }
                change={event.location?.landmark || ""}
                inputClassName="border-0 w-full"
                labelClassName="bottom-0 -top-4 h-min dark:bg-gray-950"
              />
            </div>
            {/* Venue Input */}
            <div className="flex items-center px-2 py-2 border rounded border-gray-300">
              <CustomInput
                placeholder="Omotola Hall"
                id="Venue"
                setChange={(value: string | undefined) =>
                  event.setLocation({
                    ...event.location,
                    venue: value as string,
                  })
                }
                change={event.location?.venue || ""}
                inputClassName="border-0 w-full"
                labelClassName="bottom-0 -top-4 h-min dark:bg-gray-950"
              />
            </div>
            {/* Campus Input */}
            <div className="flex items-center px-2 py-2 border rounded border-gray-300">
              <CustomInput
                placeholder="University of Lagos"
                id="Campus"
                setChange={(value: string | undefined) =>
                  event.setLocation({
                    ...event.location,
                    campus: value as string,
                  })
                }
                change={event.location?.campus || ""}
                inputClassName="border-0 w-full"
                labelClassName="bottom-0 -top-4 h-min dark:bg-gray-950"
              />
            </div>
          </div>
        </div>
      )}
      {event.locationType === "Online Event" && (
        <div className="grid grid-cols-2 gap-2">
          <div className="border flex items-center px-2 py-2 border-gray-500 h-min rounded">
            <MapPin />
            <div className="flex-1">
              <CustomInput
                id="Online Address Link"
                setChange={(value: string | undefined) =>
                  event.setLinkAddress({
                    ...event.linkAddress,
                    link: value as string,
                  })
                }
                change={event.linkAddress?.link || ""}
                inputClassName="border-0 w-full"
                labelClassName="bottom-0 -top-4 h-min dark:bg-gray-950"
              /> 
            </div>
          </div>
          <div className="space-y-2">
            <div className="border flex items-center px-2 py-2 border-gray-500 rounded">
              <RadioTower />
              <div className="flex-1">
                <CustomInput
                  id="Passcode(if any)"
                  setChange={(value: string | undefined) =>
                    event.setLinkAddress({
                      ...event.linkAddress,
                      key: value as string,
                    })
                  }
                  change={event.linkAddress?.key || ""}
                  inputClassName="border-0 w-full"
                  labelClassName="bottom-0 -top-4 h-min dark:bg-gray-950"
                />
              </div>
            </div>
            <p className="text-xs text-gray-500">
              passcode will be delivered to attendees after ticket purchase if
              sold
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationComp;

const LocationOptions = [
  { title: "Venue", icon: MapPin },
  { title: "Online Event", icon: RadioTower },
  { title: "Undisclosed Venue", icon: EyeOff },
];
