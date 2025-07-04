
// export interface Tticket {
//     id: string;
//     eventId: string;
//     active: boolean;
//     quantity: number;
//     price: number;
//     status: string;
//     index: number;
//     reference: string;
//     userId: string;
//     createdAt: string;
//     updatedAt: string;
// }

export interface WithdrawalRequest {
  id: string;
  userId: string;
  accountNumber: string;
  amount: number;
  status: "pending" | "completed" | "rejected";
  createdAt: Date;
  updatedAt: Date;
}

export interface EventCreator {
    id: string;
    hostId: string;
    eventName: string;
    type: string;
    mobileticketImage: string;
    linkAddress: {
    link: string;
    key: string;
  } ;
  locationType: string;
    location: {
    landmark: string;
    venue: string;
    campus: string
  };
    bgImage: string;
    ticketImage: string;
    noTickets: number;
    ticketCalc: number;
    prices: {
        // [key: string]: number;
        [key: string]: string
    };
    date:{
    from: string;
    to: string;
  } | object;
    status: string;
    time: {
    from: string;
    to: string;
  } | object;
    createdAt: string;
    updatedAt: string;
    tickets: Tticket[];
    host: {
        id: string;
        username: string;
        password: string;
        avatar: string
        email: string;
        role: string;
        createdAt: string;
        updatedAt: string;
    };
    ticketsPurchased: number;
    amountMade: number;

}

export type EventData = {
  events : EventCreator[];
  totalEvents : number;
  totalAmountMade: number;
}

export type User = {
    id: string;
    username: string;
    email: string;
    walletBalance: string;
    role: string;
    createdAt: string;
    updatedAt: string;
}

export interface TicketHistory {
  id: string;
  eventId: string;
  active: boolean;
  quantity: number;
  price: number;
  status: string;
  reference: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  event: {
    id: string;
    hostId: string;
    eventName: string;
    type: string;
    location: {
      landmark: string;
      venue: string;
      campus: string;
    };
    locationType: string;
    linkAddress: {
      link: string;
      key: string;
    };
    bgImage: string;
    ticketImage: string;
    noTickets: number;
    ticketCalc: number;
    prices: {
      [key: string]: number;
    };
    date: {
      from: string;
      to: string;
    };
    status: string;
    time: {
      from: string;
      to: string;
    };
    createdAt: string;
    updatedAt: string;
  };
}

export interface TticketWithEvent extends Tticket {
  event: Event;
}

export type Tticket = {
  id: string;
  eventId: string;
  active: boolean;
  quantity: number;
  price: number;
  type: string;
  status: string;
      index: number;
  reference: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
};