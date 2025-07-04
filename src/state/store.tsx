import { useEffect } from "react";
import { DateRange } from "react-day-picker";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type RegisterState = {
  register: {
    username: string;
    email?: string;
    accessToken: string;
    role: string;
    profileImage?: string;
  };
};

type RegisterAction = {
  setRegister: (register: RegisterState["register"]) => void;
  logOut: () => void;
};

export type UserState = {
  user: {
    username: string;
    email: string;
    role: string;
    hostedEvents: Array<[Event]>;
    ticket: Array<[Ticket]>;
  };
};

export type DiscoverySearchState = {
  name: string;
}

export type DiscoverySearchAction = {
  setName: (name: DiscoverySearchState["name"]) => void;
}

type EventState = {
  eventName: string | undefined;
  eventType: string | undefined;
  location: {
    landmark: string | undefined;
    venue: string | undefined;
    campus: string | undefined;
  };
  locationType: string | undefined;
  passkey: string | undefined;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  prices: { [key: string]: number };
  others: string | undefined;
  linkAddress:
    | { link?: string | undefined; key?: string | undefined }
    | undefined;
  date: DateRange;
  noTickets: number | undefined;
  bgImage: string | undefined;
  time: { from: string | undefined; to: string | undefined };
  ticketImage: string | undefined;
  mobileTicketImage: string | undefined;
};

type EventAction = {
  setBgImage: (bgImage: EventState["bgImage"]) => void;
  setTime: (time: EventState["time"]) => void;
  setTicketImage: (ticketImage: EventState["ticketImage"]) => void;
  setMobileTicketImage: (ticketImage: EventState["ticketImage"]) => void;
  setEventName: (eventName: EventState["eventName"]) => void;
  setEventType: (eventType: EventState["eventType"]) => void;
  setLocation: (location: EventState["location"]) => void;
  setLocationType: (locationType: EventState["locationType"]) => void;
  setPasskey: (passkey: EventState["passkey"]) => void;
  setLinkAddress: (linkAddress: EventState["linkAddress"]) => void;
  removePrice: (category: string) => void;
  clearPrice: () => void;
  setPrices: (price: EventState["prices"]) => void;
  setDate: (date: EventState["date"]) => void;
  setNoTickets: (ticket: EventState["noTickets"]) => void;
  setOthers: (others: EventState["others"]) => void;
  clearEvent: () => void;
  // clearPrice: (price: EventState["prices"]) => void;
};

export type Ticket = {
  ticket: string;
};

export const useDiscoverySearchStore = create<DiscoverySearchAction & DiscoverySearchState>()((set) => ({
  name: "",
  setName: (name) => set({ name: name }),
}));


export const useEventStore = create<EventAction & EventState>()((set) => ({
  eventName: undefined,
  eventType: undefined,
  location: {
    landmark: undefined,
    venue: undefined,
    campus: undefined,
  },
  linkAddress: {
    link: "",
    key: "",
  },
  locationType: "Venue",
  passkey: undefined,
  prices: {},
  others: undefined,
  date: {
    from: undefined,
    to: undefined,
  },
  noTickets: undefined,
  bgImage: undefined,
  time: { from: undefined, to: undefined },
  ticketImage: undefined,
  mobileTicketImage: undefined,
  setBgImage: (bgImage) => set({ bgImage: bgImage }),
  setTime: (time) => set({ time: time }),
  setTicketImage: (ticketImage) => set({ ticketImage: ticketImage }),
  setMobileTicketImage: (mobileTicketImage) =>
    set({ mobileTicketImage: mobileTicketImage }),
  setEventName: (eventName) => set({ eventName: eventName }),
  setEventType: (eventType) => set({ eventType: eventType }),
  setLocation: (location) => set({ location: location }),
  setLocationType: (locationType) => set({ locationType: locationType }),
  setPasskey: (passkey) => set({ passkey: passkey }),
  setLinkAddress: (linkAddress) => set({ linkAddress: linkAddress }),
  removePrice: (category) =>
    set((state) => {
      const updatedPrices = { ...state.prices };
      delete updatedPrices[category];
      return { prices: updatedPrices };
    }),

  clearPrice: () => set({ prices: {} }),
  setPrices: (prices) => set({ prices: prices }),
  setDate: (date) => set({ date: date }),
  setOthers: (others) => set({ others: others }),
  setNoTickets: (noTickets) => set({ noTickets: noTickets }),
  clearEvent: () =>
    set({
      eventName: undefined,
      eventType: undefined,
      location: undefined,
      locationType: "Venue",
      passkey: undefined,
      prices: {},
      others: undefined,
      date: {
        from: undefined,
        to: undefined,
      },
      noTickets: 0,
      bgImage: undefined,
      ticketImage: undefined,
    }),
}));

export const useRegisterStore = create<RegisterAction & RegisterState>()(
  persist(
    (set) => ({
      register: {
        username: "",
        email: "",
        accessToken: "",
        role: "",
      },
      setRegister: (register) => set({ register: register }),
      logOut: () => set({ register: undefined }),
    }),
    {
      name: "persist",
    }
  )
);

type ThemeStore = {
  theme: "light" | "dark" | "system";
  setTheme: (theme: ThemeStore["theme"]) => void;
};

const storageKey = "vite-ui-theme";
export const useTheme = create<ThemeStore>((set) => ({
  theme: (localStorage.getItem(storageKey) as ThemeStore["theme"]) || "system",
  setTheme: (theme) => {
    localStorage.setItem(storageKey, theme);
    set({ theme });
  },
}));

export function useThemeSync() {
  const theme = useTheme((state) => state.theme);
  const root = window.document.documentElement;
  root.classList.remove("light", "dark");

  useEffect(() => {
    if (theme === "system") {
      // const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
      //   .matches
      //   ? "dark"
      //   : "light";
      const systemTheme = "light";

      root.classList.add(systemTheme);
    }

    root.classList.add(theme);
  }, [root.classList, theme]);
}
