import { SelectContent, SelectGroup, SelectItem } from "./ui/select";
import { capitalizeFirstChar } from "@/lib/utils";

const PriceDrops = ({prices}: {prices: [string, string | number][]}) => {
  return (
    <SelectContent>
      <SelectGroup>
        {prices.map(([category, price], index) => (
            <SelectItem key={index} value={category}>
            {capitalizeFirstChar(category)} - ₦{price}
            </SelectItem>
        ))}
      </SelectGroup>
    </SelectContent>
  );
}

export default PriceDrops;
