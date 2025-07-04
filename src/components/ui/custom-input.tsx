/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState } from "react";
import { Label } from "./label";
import { Input2 } from "./input";
import { cn } from "@/lib/utils";

type CustomInputT = {
  setChange:
    | React.Dispatch<React.SetStateAction<string>>
    | ((b: string | undefined) => void);
  change: string | undefined | number;
  id: string;
  inputClassName?: string;
  labelClassName?: string;
  placeholder?: string;
};

const CustomInput: React.FC<CustomInputT> = ({
  setChange,
  change,
  id,
  inputClassName,
  labelClassName,
  placeholder,
}) => {
  const ref = useRef(null);
  const [state, setState] = useState(false);
  useEffect(() => {
    const handleOutsideClick = (event: any) => {
      if (event?.target.id != id) {
        if (ref.current && !change) {
          setState(false);
        }
      }
    };
    document.addEventListener("click", handleOutsideClick);

    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, [change, setState, id]);
  return (
    <section className="relative w-full">
      <Label
        className={cn(
          `text-sm bg-white px-1 text-gray-500 absolute bottom-7 left-3`,
          {
            "bottom-3": !state,
          },
          labelClassName,
        )}
      >
        {id} <span className="text-red-500">*</span>
      </Label>
      <Input2
        className={cn(inputClassName, "placeholder:text-gray-200 dark:placeholder:text-gray-700")}
        placeholder={placeholder}
        id={id}
        ref={ref}
        value={change}    
        onChange={(e) => {
          setChange(e.target.value);
        }}
        onClick={() => {
          setState(true);
        }}
      />
    </section>
  );
};

export default CustomInput;
