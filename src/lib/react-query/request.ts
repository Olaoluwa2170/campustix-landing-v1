import { EventCreator } from "../index.types";
import { queryKey, useTanQuery } from "./query_mutation";


export const useGetEventsByIdCreator = (id: string | undefined): {data: EventCreator, isLoading: boolean} => {
const {data, isLoading} = useTanQuery({key: [queryKey.eventsIdCreator], url: `events/host/${id}`, query: id});
  return {data, isLoading}
}


