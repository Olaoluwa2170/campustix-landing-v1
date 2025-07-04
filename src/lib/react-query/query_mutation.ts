import useAxiosPrivate from "@/components/hooks/useAxiosPrivate";
import { toast } from "@/components/ui/use-toast";
import { useEventStore } from "@/state/store";
import { useMutation, useQuery, UseQueryResult } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { EventCreator, EventData, Tticket, WithdrawalRequest } from "../index.types";
import { EventCardProps } from "@/components/discover/event-card";
import { cleanObj } from "../utils";

export type Event = {
  id: number | string;
  eventName: string;
  type: string;
  time: {
    from: string;
    to: string;
  };
  locationType: string;
  linkAddress: {
    link: string;
    key: string;
  };
  location: {
    landmark: string;
    venue: string;
    campus: string
  };
  noTickets: number;
  ticketCalc: number;
  bgImage: string;
  host: {
    username: string
    avatar: string
  };
  ticketImage: string;
  date:{
    from: string;
    to: string;
  };
  prices: {[key: string]: string};
  createdAt: Date;
  updatedAt: Date;
};

export const queryKey = {
  events: 'events',
  eventsId:'eventsId',
  eventsIdCreator: 'eventsIdCreator',
  paystack: 'paystack',
  user: 'user',
  verifyHost: 'verifyHost',
  eventsCreator: 'creator',
  ticketHistory: 'ticketHistory',
  verifyTicket: 'verifyTicket',
  withdrawalRequest: 'withdrawRequest',
  getBanks: 'getBanks',
  getCategories: 'getCategories'
}



// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const useTanQuery = (params: { key: string[], url: string, query?: string, enabled?: boolean }) => {
  const axios = useAxiosPrivate();
  return useQuery({
    queryKey: [...params.key, params.query],
    queryFn: async () => {
      const response = await axios.get(`/api/${params.url}`);
      return response.data.data;
    },
    enabled: params.enabled
  });
}

export const useGetTicketHistory = () => {
  const response = useTanQuery({key: [queryKey.ticketHistory], url: `tickets/history`})
  return response
};

export const useVerifyTicketHost = (ticketId: string) => {
  const response = useTanQuery({key: [queryKey.verifyHost, ticketId], url: `verify-host/${ticketId}`, enabled: ticketId.length === 10})
  return response
}

export const useGetProfile = () => {
  const response = useTanQuery({key: [queryKey.user], url: 'profile'})
  return response
}

export const useGetEventsById = (id: string | undefined) => {
  const event = useEventStore();
  const axios = useAxiosPrivate();
  return useQuery({
    queryKey: [queryKey.eventsId, id],
    queryFn: async (): Promise<EventCreator> => {
      const response = await axios.get(`/api/events/${id}`);
      event.clearEvent();
      return response.data;
    },
  });
};

export const useVerifyTicket = (reference: string): {data: {status:string, quantity: number, event: EventCreator, data: Tticket[], message:string}, isLoading: boolean, error: Error | null} => {
  const response = useTanQuery({
    key: [queryKey.verifyTicket, reference], 
    url: `verify?reference=${reference}`,
    enabled: reference?.length === 10
  });

  const {data, isLoading, error} = response;

  if (error instanceof Error) {
    return {
      data: {
        status: 'error',
        quantity: 0,
        event: {} as EventCreator,
        data: [],
        message: error.message
      },
      isLoading: false,
      error: new Error(((error as AxiosError)?.response?.data as { message?: string })?.message || error.message)
    };
  }

  return {data, isLoading, error};
}

export const useWithdrawRequest = (): {data: WithdrawalRequest[], isLoading: boolean, error: Error | null} => {
    const response = useTanQuery({
      key: [queryKey.withdrawalRequest],
      url: 'events/withdrawal-request'
    })

    const {data, isLoading, error} = response

    if (error instanceof Error) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive'
      })
    }

    return {data, isLoading, error}
}

export const useGetBanks = () => {
  const response = useTanQuery(
    {
      key: [queryKey.getBanks],
      url: 'get-banks'
    }
  )

  const {data, isLoading, error} = response
  

  if (error instanceof Error) {
    toast({
      title: 'Error',
      description: error?.message,
      variant: 'destructive'
    })
  }

  return {data: (data as {data: {name: string, code: string}[]})?.data, isLoading, error}
}

export const useResolveBank = () => {
  const axiosPrivate = useAxiosPrivate();
  return useMutation({
    mutationFn: async ({bankCode, accountNumber}: {bankCode: string, accountNumber: string}) => {
      const response = await axiosPrivate.post(`/api/resolve-bank`, {
        bankCode,
        accountNumber
      })
      return response.data
    }
  })
}

export const useGetEvents = (filter: Record<string, string | number | boolean | undefined>) => {
  const axios = useAxiosPrivate();
  return useQuery({
    queryKey: [queryKey.events, filter],
    queryFn: async (): Promise<{data: EventCardProps[], page: {page: number, total_pages: number | null, total_count: number}}> => {
      const response = await axios.get(`/api/events?${new URLSearchParams(cleanObj(filter) as Record<string, string>).toString()}`);
      return {data:response.data.data, page:response.data.page};
    },
  });
};

export const  useCheckout = (

) => {
  const axios = useAxiosPrivate();
  return useMutation({
    mutationFn: async ({ ticketNumber, checkoutPrice, eventId }: { ticketNumber: number; checkoutPrice: number, eventId: string | number | undefined}) => {
      const response = await axios.post(
        "/api/initialize-transaction",
        {
            ticketNumber,
          checkoutPrice,
          eventId   
        }
      );
      return response.data;
    },
  });
};

export const useVerifyReference = (reference: string) => {
  const axios = useAxiosPrivate();
  return useQuery({
    queryKey: [queryKey.paystack, reference],
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    queryFn: async (): Promise<any> => {
      const response = await axios.get(`/api/verify?reference=${reference}`);
      return response.data;
    },
  });
};

export const useVerifyTicketReference = async (reference: string) => {
  const axios = useAxiosPrivate();
  try {
    const response = await axios.get(`/api/verify/${reference}`);
    return response.data;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.log(error);
    return toast({
      title: error?.data.message});
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const useGetEventsByCreator = (): UseQueryResult<EventData, any> => {
  const axios = useAxiosPrivate();
  return useQuery({
    queryKey: [queryKey.eventsCreator],
    queryFn: async (): Promise<[Event]> => {
      const response = await axios.get(`/api/events/creator`);
      return response.data;
    },
  });
};  

export const useGetCategories = () => {
  const response = useTanQuery({key: [queryKey.getCategories], url: 'events/categories'})
  return response
}



export const useGetUniversities = (search?: string) => {
  const response = useTanQuery({
    key: ['universities', search ?? ''],
    url: `universities?search=${search ?? ''}`,
  });
  return response;
};
