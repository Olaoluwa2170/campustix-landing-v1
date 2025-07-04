import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const dates = [
  { label: "All Dates", value: "all" },
  { label: "Today", value: "today" },
  { label: "Tomorrow", value: "tomorrow" },
  { label: "This Week", value: "week" },
  { label: "This Month", value: "month" },
];

export const eventCategories = [
  { label: "All Categories", value: "all" },
  { label: "Sports", value: "sports" },
  { label: "Arts & Theatre", value: "arts_theatre" },
  { label: "Miscellaneous", value: "misc" },
  { label: "Religious", value: "religious" },
  { label: "Party", value: "party" },
  { label: "Charity", value: "charity" },
  { label: "Outdoor", value: "outdoor" },
  { label: "Health", value: "health" },
  { label: "Festival", value: "festival" },
];

export function capitalizeFirstChar(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function formatTime(dateString: string): string {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
    // hour: '2-digit',
    // minute: '2-digit',
    // second: '2-digit',
  };
  return new Intl.DateTimeFormat("en-US", options).format(date);
}
export function formatTimeShort(dateString: string): string {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
    // hour: '2-digit',
    // minute: '2-digit',
    // second: '2-digit',
  };
  return new Intl.DateTimeFormat("en-US", options).format(date);
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "m";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return num.toString();
}

export interface DateComparison {
  (d1: Date, d2: Date): boolean;
}

export const isSameDay: DateComparison = (d1, d2) => {
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
};

export interface DateComparison {
  (d1: Date, d2: Date): boolean;
}

export const isSameMonth: DateComparison = (d1, d2) => {
  return (
    d1.getFullYear() === d2.getFullYear() && d1.getMonth() === d2.getMonth()
  );
};

export const locationType = {
  online: "Online Event",
  physical: "Venue",
  undisclosed: "Undisclosed Venue",
};

export const DateTimeString = (
  date:
    | {
        from: string;
        to: string;
      }
    | object
) => {
  return `${"from" in date ? formatTimeShort(date.from) : ""} - ${"to" in date ? formatTimeShort(date.to) : ""}`;
};

export function generateImageLink(ticketUrl: string, color?: string) {
  const baseLink = `https://res.cloudinary.com/dkn4ebig9/image/upload/w_2000,h_647,c_fill/l_1st_bg_pe1wdc.png,e_colorize,co_rgb:${color ? color.replace("#", "") : "ff78c4"}/l_2nd_bg_wl8dxg.png/v1738950118/`;
  const baseLinkMobile = `https://res.cloudinary.com/dkn4ebig9/image/upload/w_450,h_600,c_fill/l_1stMobile_gemusv.png,e_colorize,co_rgb:${color ? color.replace("#", "") : "ff78c4"}/l_2ndMobile_3_uujx1a.png/v1738825898/`;

  const baseImageName = ticketUrl.split("/").pop();
  const url = `${baseLink}${baseImageName}`;
  const mobileUrl = `${baseLinkMobile}${baseImageName}`;
  return { url, mobileUrl };
}

export function formatTime12Hour() {
  const date = new Date();
  let hours = date.getHours();
  // let minutes = date.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";

  hours = hours % 12 || 12;
  // minutes = minutes.toString().padStart(2, "0");

  return `${hours}:00 ${ampm}`;
}

const currentTime = formatTime12Hour();

export function compareTimes(time1: string = currentTime, time2: string) {
  const parseTime = (time: string) => {
    const [hour, minute] = time.split(/[: ]/);
    const ampm = time.includes("PM") ? 12 : 0;
    return ((parseInt(hour) % 12) + ampm) * 60 + parseInt(minute);
  };

  return parseTime(time1) - parseTime(time2);
}

export function cleanObj(obj: Record<string, string | number | boolean | undefined>) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  return Object.fromEntries(Object.entries(obj).filter(([_, value]) => value !== undefined && value !== "" && value !== null && value !== "all"));
}