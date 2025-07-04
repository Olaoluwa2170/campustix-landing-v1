import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useSearchParams } from "react-router-dom";

type Props = {
  data: Array<{ value: string; label: string }>;
  params: string;
  className?: string;
  defaultValue?: string;
};

export function CustomSelect({ data, params, className, defaultValue }: Props) {
  const [searchParams, setSearchParams] = useSearchParams();
//   const navigate = useNavigate();

  const currentParams = new URLSearchParams(searchParams.toString());

  const handleValueChange = (value: string) => {
    currentParams.set(params!, value);
    setSearchParams(`?${currentParams.toString()}`);
  };
  return (
    <Select onValueChange={(value) => handleValueChange(value)} defaultValue={defaultValue}>
      <SelectTrigger className={cn("w-[180px] focus:outline-none border", className)}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {data.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}


export function CustomSelectForm({
  setSelectValue,
  selectValue,
  placeholder,
  data,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setSelectValue: any;
  selectValue: string;
  placeholder: string;
  data: Array<{ value: string; label: string }>;
}) {
  return (
    <Select value={selectValue} onValueChange={setSelectValue}>
      <SelectTrigger className="w-full rounded border-gray-500 py-5 border dark:bg-transparent dark:ring-offset-0 dark:text-gray-950">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="dark:bg-white dark:ring-offset-0 dark:text-gray-950">
        <SelectGroup>
          {/* <SelectLabel>Fruits</SelectLabel> */}
          {data.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
